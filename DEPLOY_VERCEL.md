# 🚀 Deploy Smart Voyage to Vercel (Single Platform)

This guide will help you deploy both frontend and backend together on Vercel in one go!

## ✅ Prerequisites

1. **GitHub Account** (free)
2. **Vercel Account** (free) - Sign up at [vercel.com](https://vercel.com)
3. **Gemini API Key** (for AI features)

## 📦 Step 1: Prepare Your Code

Your code is already set up! The project includes:
- ✅ Frontend (React + Vite)
- ✅ Backend API routes (converted to Vercel serverless functions)
- ✅ Vercel configuration (`vercel.json`)

## 🔧 Step 2: Push to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Smart Voyage"
   ```

2. **Create a GitHub repository**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it: `smart-voyage` (or any name)
   - Don't initialize with README
   - Click "Create repository"

3. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/smart-voyage.git
   git branch -M main
   git push -u origin main
   ```

## 🚀 Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. **Go to Vercel**: [vercel.com](https://vercel.com)
2. **Sign up/Login** with GitHub
3. **Click "Add New Project"**
4. **Import your GitHub repository**:
   - Select `smart-voyage` (or your repo name)
   - Click "Import"
5. **Configure Project**:
   - **Framework Preset**: Vite (auto-detected)
   - **Root Directory**: `./` (leave as is)
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `dist` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)
6. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add:
     ```
     GEMINI_API_KEY=your_gemini_api_key_here
     ```
7. **Click "Deploy"**
8. **Wait for deployment** (2-3 minutes)
9. **Your site is live!** 🎉

### Option B: Using Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   - Follow the prompts
   - When asked about environment variables, add:
     ```
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

4. **For production deployment**:
   ```bash
   vercel --prod
   ```

## 🌐 Your Live Site

After deployment, you'll get a URL like:
```
https://smart-voyage.vercel.app
```

Vercel automatically provides:
- ✅ HTTPS certificate
- ✅ Global CDN
- ✅ Automatic deployments on git push
- ✅ Preview deployments for pull requests

## 🔄 Automatic Deployments

Once connected to GitHub:
- **Every push to `main` branch** → Production deployment
- **Every pull request** → Preview deployment
- **No manual deployment needed!**

## ⚙️ Environment Variables

To add/update environment variables:

1. Go to Vercel Dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add:
   - `GEMINI_API_KEY` = Your Gemini API key
5. Redeploy (or it auto-redeploys)

## 📝 API Endpoints

Your API endpoints will be available at:
- `https://your-site.vercel.app/api/generate-itinerary`
- `https://your-site.vercel.app/api/chat`
- `https://your-site.vercel.app/api/ai-filter-destinations`

## 🐛 Troubleshooting

### Build Fails
- Check Vercel build logs
- Make sure all dependencies are in `package.json`
- Verify `npm run build` works locally

### API Routes Not Working
- Check environment variables are set
- Verify API routes are in `/api` folder
- Check Vercel function logs

### Frontend Can't Connect to API
- API calls use relative paths (`/api/...`)
- Should work automatically on Vercel
- If issues, check browser console for errors

## 🎉 That's It!

Your full-stack app is now live on a single platform with:
- ✅ Frontend (React)
- ✅ Backend (Serverless Functions)
- ✅ Automatic deployments
- ✅ Free SSL/HTTPS
- ✅ Global CDN

## 📚 Next Steps

1. **Custom Domain** (optional):
   - Go to Vercel Dashboard → Settings → Domains
   - Add your custom domain

2. **Monitor Usage**:
   - Check Vercel Dashboard for analytics
   - Monitor API function execution times

3. **Update Code**:
   - Just push to GitHub
   - Vercel auto-deploys!

---

**Need Help?**
- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

