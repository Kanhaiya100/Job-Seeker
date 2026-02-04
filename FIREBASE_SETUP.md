# Firebase Setup Instructions

This guide will help you set up Firebase Authentication and Firestore for your EduHub application.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter your project name (e.g., "EduHub")
4. Follow the setup wizard (you can disable Google Analytics if not needed)
5. Click **"Create project"**

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon (</> )** to add a web app
2. Enter an app nickname (e.g., "EduHub Web")
3. Check **"Also set up Firebase Hosting"** (optional)
4. Click **"Register app"**
5. **Copy the Firebase configuration** - you'll need these values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 3: Enable Authentication

1. In the Firebase Console, go to **Authentication** from the left menu
2. Click **"Get started"**
3. Go to the **"Sign-in method"** tab
4. Enable **"Email/Password"** authentication:
   - Click on **"Email/Password"**
   - Toggle **"Enable"** to ON
   - Click **"Save"**
5. Go to the **"Users"** tab
6. Click **"Add user"** to create your admin account:
   - Enter admin email (e.g., admin@example.com)
   - Enter a strong password
   - Click **"Add user"**

## Step 4: Set Up Firestore Database

1. In the Firebase Console, go to **Firestore Database** from the left menu
2. Click **"Create database"**
3. Choose **"Start in production mode"** (we'll update rules next)
4. Select a location closest to your users
5. Click **"Enable"**

### Update Firestore Security Rules

1. Go to the **"Rules"** tab in Firestore
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow public read access to courses, jobs, and categories
    match /courses/{courseId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /jobs/{jobId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /categories/{categoryId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

## Step 5: Get Firebase Admin SDK Credentials (Backend)

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Go to the **"Service accounts"** tab
3. Click **"Generate new private key"**
4. Click **"Generate key"** in the confirmation dialog
5. A JSON file will be downloaded - this is your service account key

### Configure Backend

1. Rename the downloaded file to `firebase-credentials.json`
2. Place it in `/app/backend/firebase-credentials.json`

**IMPORTANT: Never commit this file to version control!**

The `.gitignore` should already include:
```
firebase-credentials.json
firebase-admin.json
```

## Step 6: Configure Frontend Environment Variables

Create or update `/app/frontend/.env` with your Firebase web config:

```env
REACT_APP_BACKEND_URL=your-backend-url-here

# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-api-key-here
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id

WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
```

## Step 7: Restart the Application

After adding the Firebase credentials and environment variables:

```bash
# Restart backend
sudo supervisorctl restart backend

# Restart frontend
sudo supervisorctl restart frontend
```

## Testing Your Setup

1. **Test Admin Login:**
   - Go to `/admin/login`
   - Use the admin credentials you created in Step 3
   - You should be redirected to the admin dashboard

2. **Test Firestore:**
   - Try adding a category from the admin panel
   - Try adding a course or job
   - Verify data appears in the Firestore console

3. **Test Public Access:**
   - Go to `/courses` or `/jobs`
   - Data should be visible without authentication

## Troubleshooting

### "Firebase not configured" Error
- Make sure `firebase-credentials.json` is in `/app/backend/`
- Restart the backend: `sudo supervisorctl restart backend`

### Admin Login Not Working
- Verify the user exists in Firebase Authentication console
- Check that Email/Password authentication is enabled
- Check browser console for specific error messages

### Firestore Permission Denied
- Verify Firestore security rules are published
- Make sure you're authenticated when trying to write data
- Public reads should work without authentication

### Environment Variables Not Loading
- Make sure `.env` files don't have comments on the same line as variables
- Restart services after modifying `.env` files
- Check variable names start with `REACT_APP_` for frontend

## Production Deployment

Before deploying to production:

1. **Secure your Firestore rules** based on your specific needs
2. **Add your production domain** to Firebase Authentication authorized domains
3. **Enable App Check** for additional security
4. **Set up monitoring** in Firebase Console
5. **Configure backup** for Firestore data

## Additional Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
- [Firebase Console](https://console.firebase.google.com/)

## Support

For Firebase-specific issues, refer to:
- [Firebase Support](https://firebase.google.com/support)
- [Stack Overflow - Firebase Tag](https://stackoverflow.com/questions/tagged/firebase)
