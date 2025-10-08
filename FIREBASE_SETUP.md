# Firebase Setup Guide

## Required Firebase Services

This application uses the following Firebase services:
1. **Authentication** - For admin login
2. **Firestore Database** - For storing registrations
3. **Storage** - For storing uploaded documents

---

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `swim-fest-register` (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create Project"

---

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Click on "Sign-in method" tab
4. Enable **Email/Password** provider
5. Click "Save"

### Create Admin User
1. Go to **Authentication > Users** tab
2. Click "Add User"
3. Email: `admin@gmail.com`
4. Password: `admin@9692` (or your secure password)
5. Click "Add User"

---

## 3. Create Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create Database"
3. Select **Start in test mode** (we'll update rules later)
4. Choose a location closest to your users
5. Click "Enable"

### Set Firestore Security Rules

Go to **Firestore Database > Rules** and paste:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to create registrations
    match /registrations/{registration} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    
    // Admin-only collections
    match /admins/{admin} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Click "Publish"**

---

## 4. Enable Storage

1. In Firebase Console, go to **Storage**
2. Click "Get Started"
3. Select **Start in test mode**
4. Click "Next" and "Done"

### Set Storage Security Rules

Go to **Storage > Rules** and paste:

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /registrations/{allPaths=**} {
      // Allow anyone to upload documents
      allow create: if true;
      // Only authenticated users (admins) can read documents
      allow read: if request.auth != null;
    }
  }
}
```

**Click "Publish"**

---

## 5. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (⚙️ icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register app with nickname: `swim-fest-web`
5. Copy the `firebaseConfig` object

---

## 6. Update Your Application

### File: `src/lib/firebase.ts`

Replace the configuration with your Firebase config:

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID" // Optional
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
```

---

## 7. Firestore Collections Structure

The application will automatically create the following structure:

```
registrations/
  └── {auto-generated-id}
       ├── regID: "SWIM12345678"
       ├── invitationId: "INV12345678"
       ├── studentName: string
       ├── fatherName: string
       ├── occupation: string
       ├── address: string
       ├── phone: string
       ├── email: string
       ├── ageGroup: string
       ├── selectedEvents: array
       ├── attachments: {
       │    ├── aadhaarUrl: string
       │    └── dobUrl: string
       │   }
       ├── registrationFee: number
       ├── eventsFee: number
       ├── totalAmount: number
       ├── status: string
       ├── paymentStatus: string
       ├── paymentRef: {
       │    ├── txnToken: string
       │    ├── upiLink: string
       │    ├── qrUrl: string
       │    └── utr: string
       │   }
       ├── createdAt: timestamp
       ├── updatedAt: timestamp
       ├── approvedAt: timestamp
       ├── approvedBy: string
       ├── attendedAt: timestamp
       └── attendedBy: string
```

---

## 8. Storage Structure

Documents will be stored in this structure:

```
registrations/
  └── {regID}/
       ├── aadhaar-{timestamp}.jpg
       └── dob-{timestamp}.jpg
```

---

## 9. Firestore Indexes

If you encounter index errors, Firebase will provide a link in the console to create required indexes automatically.

Common indexes needed:
- `registrations` collection:
  - `createdAt` (Descending)
  - `status` (Ascending) + `createdAt` (Descending)

---

## 10. Security Best Practices

### Production Rules (Firestore)

For production, update Firestore rules to be more secure:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Registrations
    match /registrations/{registration} {
      // Anyone can create (for user registration)
      allow create: if request.resource.data.status == 'pending';
      
      // Only admins can read and update
      allow read: if isAuthenticated();
      allow update: if isAuthenticated();
      allow delete: if false; // Never allow delete
    }
    
    // Admin collection
    match /admins/{admin} {
      allow read: if isAuthenticated();
      allow write: if false; // Only create admins manually
    }
  }
}
```

### Production Rules (Storage)

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /registrations/{regID}/{document} {
      // Allow uploads during registration
      allow create: if request.resource.size < 5 * 1024 * 1024 // 5MB limit
                    && request.resource.contentType.matches('image/.*');
      
      // Only authenticated admins can read
      allow read: if request.auth != null;
      
      // No one can update or delete
      allow update, delete: if false;
    }
  }
}
```

---

## 11. Environment Variables (Optional)

For better security, use environment variables:

### Create `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### Update `src/lib/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};
```

### Add to `.gitignore`:

```
.env
.env.local
```

---

## 12. Testing Firebase Connection

### Test Authentication:
1. Try logging in at `/admin/login`
2. Use the admin credentials you created
3. Should redirect to dashboard

### Test Firestore:
1. Complete a user registration
2. Check Firestore Console
3. You should see a new document in `registrations` collection

### Test Storage:
1. Upload documents during registration
2. Check Storage Console
3. You should see images in `registrations/{regID}/` folder

---

## 13. Monitoring & Analytics

### Enable Analytics (Optional):
1. Go to **Project Settings > Integrations**
2. Enable **Google Analytics**
3. Follow setup wizard

### Monitor Usage:
- **Authentication > Users**: Track admin logins
- **Firestore Database > Usage**: Monitor read/write operations
- **Storage > Usage**: Track storage used

---

## 14. Backup & Recovery

### Firestore Backup:
1. Go to **Firestore Database**
2. Click on **Import/Export** tab
3. Set up scheduled exports to Cloud Storage

### Storage Backup:
- Firebase Storage is automatically backed up
- For additional safety, consider exporting important documents periodically

---

## 15. Cost Estimation

Firebase offers generous free tier:

### Free Tier Limits:
- **Authentication**: 10,000 verifications/month
- **Firestore**: 
  - 50,000 reads/day
  - 20,000 writes/day
  - 1 GB storage
- **Storage**: 
  - 5 GB storage
  - 1 GB downloads/day

For a swim fest with ~500 registrations/month, you should stay within free tier.

---

## 16. Troubleshooting

### Issue: "Missing or insufficient permissions"
**Solution**: Check Firestore security rules are properly set

### Issue: "Storage upload fails"
**Solution**: 
1. Check Storage is enabled
2. Verify Storage rules allow uploads
3. Check file size < 5MB

### Issue: "Cannot read property of undefined"
**Solution**: Verify Firebase config is correct in `firebase.ts`

### Issue: "Network request failed"
**Solution**: 
1. Check internet connection
2. Verify Firebase project is active
3. Check browser console for detailed error

---

## 17. Production Checklist

Before going live:

- [ ] Firebase Authentication enabled
- [ ] Admin user created
- [ ] Firestore Database created
- [ ] Firestore security rules updated
- [ ] Storage enabled
- [ ] Storage security rules updated
- [ ] Firebase config added to app
- [ ] Tested user registration flow
- [ ] Tested admin login
- [ ] Tested document upload
- [ ] Tested approval workflow
- [ ] Tested attendance marking
- [ ] Environment variables set (if using)
- [ ] Backup strategy in place
- [ ] Monitoring enabled

---

## 18. Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Storage Security](https://firebase.google.com/docs/storage/security)
- [Firebase Pricing](https://firebase.google.com/pricing)

---

**Need Help?**

Contact: **DREAM TEAM SERVICES**  
Website: https://thedreamteamservices.com

---

## Quick Setup Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

**Firebase Setup Complete! 🎉**
