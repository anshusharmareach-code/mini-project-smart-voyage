# Deployment Guide - Smart Voyage

## 🚀 Deploy to Firebase Hosting (Recommended)

Since you already have Firebase configured, this is the easiest option.

### Prerequisites
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

### Steps to Deploy

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Initialize Firebase Hosting (if not already done):**
   ```bash
   firebase init hosting
   ```
   - Select "Use an existing project"
   - Choose "travelplanner-cba19"
   - Set public directory to: `dist`
   - Configure as single-page app: `Yes`
   - Set up automatic builds: `No` (or Yes if you want)

3. **Deploy:**
   ```bash
   firebase deploy --only hosting
   ```

4. **Your site will be live at:**
   ```
   https://travelplanner-cba19.web.app
   ```
   or
   ```
   https://travelplanner-cba19.firebaseapp.com
   ```

---

## 🌐 Alternative: Deploy to Vercel (Easy & Free)

### Steps:

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - It will automatically detect Vite and configure everything

3. **Or use Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Import your repository
   - Vercel will auto-detect and deploy

---

## 📦 Deploy Backend (Optional)

Your backend needs to be deployed separately. Options:

### Option 1: Railway (Recommended for Node.js)
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. New Project → Deploy from GitHub repo
4. Select your backend folder
5. Add environment variables:
   - `GEMINI_API_KEY=your_key_here`
   - `PORT=3001`
6. Update frontend API URLs to use Railway URL

### Option 2: Render
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repo
4. Set root directory to `backend`
5. Add environment variables
6. Update frontend API URLs

### Option 3: Heroku
1. Install Heroku CLI
2. `heroku create your-app-name`
3. `cd backend && git subtree push --prefix backend heroku main`
4. Add environment variables in Heroku dashboard

---

## ⚙️ Environment Variables for Production

### Frontend (Firebase Hosting)
- No environment variables needed (Firebase config is in code)
- If you want to use env vars, use Firebase Functions or Vercel env vars

### Backend
Create `.env` file in `backend/` folder:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

---

## 🔧 Update API URLs for Production

After deploying backend, update frontend API calls:

1. **In `src/pages/ChatPage.jsx`:**
   ```javascript
   const response = await fetch('YOUR_BACKEND_URL/api/chat', {
   ```

2. **In `src/components/TravelForm.jsx`:**
   ```javascript
   const response = await fetch('YOUR_BACKEND_URL/api/generate-itinerary', {
   ```

3. **Or create an environment variable:**
   - Create `.env` file in root:
     ```env
     VITE_API_URL=https://your-backend-url.com
     ```
   - Use in code:
     ```javascript
     const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
     ```

---

## ✅ Post-Deployment Checklist

- [ ] Test login/signup functionality
- [ ] Test itinerary creation
- [ ] Test AI chat
- [ ] Test explore page
- [ ] Verify all images load correctly
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Update CORS settings in backend if needed

---

## 🐛 Troubleshooting

### Build Errors
- Run `npm run build` locally first to catch errors
- Check console for any missing dependencies

### Firebase Deployment Issues
- Make sure you're logged in: `firebase login`
- Check project ID matches: `firebase projects:list`
- Verify `dist` folder exists after build

### Backend Not Working
- Check environment variables are set
- Verify CORS allows your frontend domain
- Check backend logs for errors

---

## 📝 Quick Deploy Commands

```bash
# Build frontend
npm run build

# Deploy to Firebase
firebase deploy --only hosting

# Preview build locally
npm run preview
```

