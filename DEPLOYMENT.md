# Deployment Guide

## Prerequisites

- Node.js 18+
- Cloudflare account
- Firebase project
- GitHub repository

## Step 1: Firebase Setup

### Create Project
1. Go to https://console.firebase.google.com
2. Click Create Project
3. Enable Google Analytics (optional)

### Get Configuration
1. Project Settings (⚙️)
2. Copy Web App config
3. Save API Key, Auth Domain, Project ID, Storage Bucket, Sender ID, App ID

### Create Service Account
1. Project Settings → Service Accounts
2. Generate New Private Key
3. Save JSON securely

### Enable Services
1. **Authentication**: Get Started → Email/Password
2. **Firestore**: Create Database → Test Mode

## Step 2: Local Setup

```bash
# Copy environment template
cp .env.example .env.local

# Fill in Firebase credentials
nano .env.local

# Install dependencies
npm install

# Test locally
npm run dev
```

Visit http://localhost:3000

## Step 3: Git Setup

```bash
git add .
git commit -m "Firebase + Cloudflare setup"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

## Step 4: Cloudflare Pages

1. Go to https://dash.cloudflare.com
2. Click Pages
3. Create a project → Connect to Git
4. Select your repository
5. Build settings:
   - Framework: Next.js
   - Build command: npm run pages:build
   - Output directory: .vercel/output/static
6. Click Save and Deploy

## Step 5: Environment Variables

1. In Pages project, go to Settings → Environment variables
2. Add variables for Production:
   - All NEXT_PUBLIC_* variables
   - FIREBASE_SERVICE_ACCOUNT_KEY
3. Redeploy

## Step 6: Test Deployment

1. Visit your Pages URL
2. Create test account
3. Create test document
4. Check Firebase Console
5. Verify everything works

## Step 7: Firestore Security

Update Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /documents/{doc=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Done!

Your app is live! 🚀

Monitor performance in Cloudflare and Firebase dashboards.
