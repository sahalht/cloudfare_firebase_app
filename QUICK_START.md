# Quick Start Guide - Deploy in 15 Minutes

## 1. Create Firebase Project (5 min)

1. Go to https://console.firebase.google.com
2. Click **Create Project**
3. Name it (e.g., "my-next-app")
4. Click **Create project** 

## 2. Get Firebase Config

1. Go to **Project Settings** (⚙️ icon)
2. Scroll to "Your apps" and click **Web** icon (`</>`)
3. Copy the configuration
4. Save these values:
   - API Key
   - Auth Domain
   - Project ID
   - Storage Bucket
   - Messaging Sender ID
   - App ID

## 3. Create Service Account

1. Go to **Project Settings** → **Service Accounts**
2. Click **Generate New Private Key**
3. Save the JSON file

## 4. Enable Services

1. **Authentication**: Click Get Started → Enable Email/Password
2. **Firestore**: Click Create Database → Test Mode → Select region

## 5. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
FIREBASE_SERVICE_ACCOUNT_KEY='{"type":"service_account",...}'
```

## 6. Test Locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000 and test signup/login.

## 7. Deploy to Cloudflare

1. Push to GitHub
2. Go to https://dash.cloudflare.com
3. Click **Pages** → **Create a project** → **Connect to Git**
4. Select your repository
5. Build settings:
   - Framework: Next.js
   - Build command: `npm run pages:build`
   - Output: `.vercel/output/static`
6. Set environment variables in Pages settings
7. Deploy!

## Done! 🎉

Your app is now live on Cloudflare Pages!

For issues, check TROUBLESHOOTING.md
