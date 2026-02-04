from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone
from firebase_config import initialize_firebase, get_firestore_client, verify_firebase_token

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Initialize Firebase
db = initialize_firebase()

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer()

# Models
class Course(BaseModel):
    id: Optional[str] = None
    title: str
    description: str
    category: str
    telegramLink: str
    thumbnail: str
    dateAdded: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class Job(BaseModel):
    id: Optional[str] = None
    title: str
    company: str
    location: str
    salary: str
    type: str
    description: str
    applyLink: str
    datePosted: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class Category(BaseModel):
    id: Optional[str] = None
    name: str
    type: str

class LoginRequest(BaseModel):
    idToken: str

class MessageResponse(BaseModel):
    message: str

# Auth dependency
async def verify_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if db is None:
        # Allow access in placeholder mode for development
        return {"uid": "placeholder-admin", "email": "admin@placeholder.com"}
    
    token = credentials.credentials
    decoded_token = verify_firebase_token(token)
    
    if not decoded_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )
    
    return decoded_token

# Routes
@api_router.get("/")
async def root():
    return {"message": "Course & Job Platform API", "status": "running"}

@api_router.post("/auth/verify")
async def verify_token(login_req: LoginRequest):
    if db is None:
        return {"message": "Placeholder mode - Firebase not configured", "user": {"uid": "placeholder", "email": "admin@placeholder.com"}}
    
    decoded = verify_firebase_token(login_req.idToken)
    if not decoded:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    return {"message": "Token verified", "user": decoded}

# Course endpoints
@api_router.get("/courses", response_model=List[Course])
async def get_courses(category: Optional[str] = None, search: Optional[str] = None):
    if db is None:
        return []
    
    try:
        courses_ref = db.collection('courses')
        query = courses_ref
        
        if category:
            query = query.where('category', '==', category)
        
        docs = query.stream()
        courses = []
        
        for doc in docs:
            course_data = doc.to_dict()
            course_data['id'] = doc.id
            
            if search:
                if search.lower() in course_data.get('title', '').lower() or \
                   search.lower() in course_data.get('description', '').lower():
                    courses.append(Course(**course_data))
            else:
                courses.append(Course(**course_data))
        
        return courses
    except Exception as e:
        logging.error(f"Error fetching courses: {e}")
        return []

@api_router.get("/courses/{course_id}", response_model=Course)
async def get_course(course_id: str):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc = db.collection('courses').document(course_id).get()
        if not doc.exists:
            raise HTTPException(status_code=404, detail="Course not found")
        
        course_data = doc.to_dict()
        course_data['id'] = doc.id
        return Course(**course_data)
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error fetching course: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/courses", response_model=Course)
async def create_course(course: Course, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        course_dict = course.model_dump(exclude={'id'})
        doc_ref = db.collection('courses').document()
        doc_ref.set(course_dict)
        
        course_dict['id'] = doc_ref.id
        return Course(**course_dict)
    except Exception as e:
        logging.error(f"Error creating course: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.put("/courses/{course_id}", response_model=Course)
async def update_course(course_id: str, course: Course, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc_ref = db.collection('courses').document(course_id)
        if not doc_ref.get().exists:
            raise HTTPException(status_code=404, detail="Course not found")
        
        course_dict = course.model_dump(exclude={'id'})
        doc_ref.update(course_dict)
        
        course_dict['id'] = course_id
        return Course(**course_dict)
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error updating course: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/courses/{course_id}", response_model=MessageResponse)
async def delete_course(course_id: str, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc_ref = db.collection('courses').document(course_id)
        if not doc_ref.get().exists:
            raise HTTPException(status_code=404, detail="Course not found")
        
        doc_ref.delete()
        return MessageResponse(message="Course deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error deleting course: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Job endpoints
@api_router.get("/jobs", response_model=List[Job])
async def get_jobs(type: Optional[str] = None, location: Optional[str] = None, search: Optional[str] = None):
    if db is None:
        return []
    
    try:
        jobs_ref = db.collection('jobs')
        query = jobs_ref
        
        if type:
            query = query.where('type', '==', type)
        
        docs = query.stream()
        jobs = []
        
        for doc in docs:
            job_data = doc.to_dict()
            job_data['id'] = doc.id
            
            if search:
                if search.lower() in job_data.get('title', '').lower() or \
                   search.lower() in job_data.get('company', '').lower() or \
                   search.lower() in job_data.get('description', '').lower():
                    if location and location.lower() not in job_data.get('location', '').lower():
                        continue
                    jobs.append(Job(**job_data))
            elif location:
                if location.lower() in job_data.get('location', '').lower():
                    jobs.append(Job(**job_data))
            else:
                jobs.append(Job(**job_data))
        
        return jobs
    except Exception as e:
        logging.error(f"Error fetching jobs: {e}")
        return []

@api_router.get("/jobs/{job_id}", response_model=Job)
async def get_job(job_id: str):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc = db.collection('jobs').document(job_id).get()
        if not doc.exists:
            raise HTTPException(status_code=404, detail="Job not found")
        
        job_data = doc.to_dict()
        job_data['id'] = doc.id
        return Job(**job_data)
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error fetching job: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/jobs", response_model=Job)
async def create_job(job: Job, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        job_dict = job.model_dump(exclude={'id'})
        doc_ref = db.collection('jobs').document()
        doc_ref.set(job_dict)
        
        job_dict['id'] = doc_ref.id
        return Job(**job_dict)
    except Exception as e:
        logging.error(f"Error creating job: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.put("/jobs/{job_id}", response_model=Job)
async def update_job(job_id: str, job: Job, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc_ref = db.collection('jobs').document(job_id)
        if not doc_ref.get().exists:
            raise HTTPException(status_code=404, detail="Job not found")
        
        job_dict = job.model_dump(exclude={'id'})
        doc_ref.update(job_dict)
        
        job_dict['id'] = job_id
        return Job(**job_dict)
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error updating job: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/jobs/{job_id}", response_model=MessageResponse)
async def delete_job(job_id: str, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc_ref = db.collection('jobs').document(job_id)
        if not doc_ref.get().exists:
            raise HTTPException(status_code=404, detail="Job not found")
        
        doc_ref.delete()
        return MessageResponse(message="Job deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error deleting job: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Category endpoints
@api_router.get("/categories", response_model=List[Category])
async def get_categories(type: Optional[str] = None):
    if db is None:
        # Return predefined categories in placeholder mode
        predefined = [
            Category(id="tech", name="Technology", type="both"),
            Category(id="business", name="Business", type="both"),
            Category(id="design", name="Design", type="both"),
            Category(id="marketing", name="Marketing", type="both"),
            Category(id="data", name="Data Science", type="both")
        ]
        if type:
            return [c for c in predefined if c.type == type or c.type == "both"]
        return predefined
    
    try:
        categories_ref = db.collection('categories')
        query = categories_ref
        
        if type:
            query = query.where('type', 'in', [type, 'both'])
        
        docs = query.stream()
        categories = []
        
        for doc in docs:
            cat_data = doc.to_dict()
            cat_data['id'] = doc.id
            categories.append(Category(**cat_data))
        
        return categories
    except Exception as e:
        logging.error(f"Error fetching categories: {e}")
        return []

@api_router.post("/categories", response_model=Category)
async def create_category(category: Category, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        cat_dict = category.model_dump(exclude={'id'})
        doc_ref = db.collection('categories').document()
        doc_ref.set(cat_dict)
        
        cat_dict['id'] = doc_ref.id
        return Category(**cat_dict)
    except Exception as e:
        logging.error(f"Error creating category: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.delete("/categories/{category_id}", response_model=MessageResponse)
async def delete_category(category_id: str, admin: dict = Depends(verify_admin)):
    if db is None:
        raise HTTPException(status_code=503, detail="Firebase not configured")
    
    try:
        doc_ref = db.collection('categories').document(category_id)
        if not doc_ref.get().exists:
            raise HTTPException(status_code=404, detail="Category not found")
        
        doc_ref.delete()
        return MessageResponse(message="Category deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error deleting category: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown():
    logger.info("Application shutting down")