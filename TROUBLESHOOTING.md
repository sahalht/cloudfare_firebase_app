# Troubleshooting Guide

## Common Issues

### Firebase Not Found
```bash
npm install firebase firebase-admin
npm run pages:build
```

### Environment Variables Not Working
- Set in Cloudflare Pages dashboard
- Use NEXT_PUBLIC_ prefix for browser variables
- Redeploy after adding variables

### Firebase Auth Fails
- Check API key is correct
- Verify auth domain
- Check Email/Password is enabled in Firebase Console

### Firestore Permission Denied
- Update security rules:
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

### API Returns 404
- Check file exists: `src/app/api/documents/route.ts`
- Rebuild: `npm run build`

### Build Fails
- Check npm install succeeds
- Check for TypeScript errors: `npm run lint`
- Check Cloudflare Pages logs

### Local Env Vars Undefined
- Copy .env.example to .env.local
- Fill in Firebase values
- Restart dev server

## Debug Steps

1. Check browser console (F12)
2. Check Cloudflare Pages logs
3. Check Firebase Console for errors
4. Test locally first before deploying

## Get Help

- Firebase Docs: https://firebase.google.com/docs
- Cloudflare Docs: https://developers.cloudflare.com/
- Next.js Docs: https://nextjs.org/docs
