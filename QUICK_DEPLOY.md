# 🚀 Quick Deploy to Vercel

## One-Command Deploy (After Setup)

```bash
vercel --prod
```

## Full Setup (First Time)

### 1. Install Vercel CLI (if not installed)
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy
```bash
vercel
```

When prompted:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No (first time)
- **Project name?** → smart-voyage (or any name)
- **Directory?** → ./
- **Override settings?** → No

### 4. Add Environment Variable
```bash
vercel env add GEMINI_API_KEY
```
- Enter your Gemini API key when prompted
- Select: Production, Preview, Development

### 5. Deploy to Production
```bash
vercel --prod
```

## 🎉 Done!

Your site will be live at: `https://smart-voyage.vercel.app` (or your custom name)

---

## Alternative: Deploy via GitHub + Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import GitHub repository
4. Add `GEMINI_API_KEY` environment variable
5. Deploy!

See `DEPLOY_VERCEL.md` for detailed instructions.

