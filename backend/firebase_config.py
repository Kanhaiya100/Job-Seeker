import firebase_admin
from firebase_admin import credentials, firestore, auth
import os
from pathlib import Path
import json

# Initialize Firebase Admin
firebase_app = None
db = None

def initialize_firebase():
    global firebase_app, db
    
    if firebase_app is not None:
        return db
    
    # Check if Firebase credentials file exists
    cred_path = Path(__file__).parent / 'firebase-credentials.json'
    
    if cred_path.exists():
        try:
            cred = credentials.Certificate(str(cred_path))
            firebase_app = firebase_admin.initialize_app(cred)
            db = firestore.client()
            print("Firebase initialized successfully")
        except Exception as e:
            print(f"Error initializing Firebase: {e}")
            print("Using placeholder configuration")
            db = None
    else:
        print("Firebase credentials not found. Please add firebase-credentials.json")
        print("Download from: Firebase Console > Project Settings > Service Accounts")
        db = None
    
    return db

def get_firestore_client():
    if db is None:
        return initialize_firebase()
    return db

def verify_firebase_token(token: str):
    try:
        decoded_token = auth.verify_id_token(token)
        return decoded_token
    except Exception as e:
        print(f"Token verification failed: {e}")
        return None