# 🚀 How to Run Smart Voyage Project

This guide will help you run both the frontend and backend of the Smart Voyage travel planner.

## 📋 Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Gemini API Key** (optional, for AI features) - [Get it here](https://aistudio.google.com/app/apikey)
- **Firebase Config** (optional, for authentication)

## 🎯 Quick Start (2 Terminals Required)

You need to run **both** the frontend and backend servers simultaneously.

### Terminal 1: Frontend (React App)

```bash
# Navigate to project root
cd /Users/arna/Documents/mini-project-ai

# Install dependencies (if not already installed)
npm install

# Start the frontend development server
npm run dev
```

The frontend will run on: **http://localhost:5173**

### Terminal 2: Backend (API Server)

```bash
# Navigate to backend directory
cd /Users/arna/Documents/mini-project-ai/backend

# Install dependencies (if not already installed)
npm install

# Make sure your .env file has the Gemini API key
# Check if .env exists and has GEMINI_API_KEY set
cat .env

# Start the backend server
npm start
# OR for development with auto-reload:
npm run dev
```

The backend will run on: **http://localhost:3001**

## 📝 Step-by-Step Setup

### 1. Frontend Setup

```bash
# Navigate to project root
cd /Users/arna/Documents/mini-project-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend should now be running at `http://localhost:5173`

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Check if .env file exists
ls -la .env

# If .env doesn't exist, create it from example
cp .env.example .env

# Edit .env file and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here

# Start backend server
npm start
```

✅ Backend should now be running at `http://localhost:3001`

### 3. Verify Setup

1. **Check Frontend**: Open `http://localhost:5173` in your browser
   - You should see the Smart Voyage homepage
   - Navigation should work

2. **Check Backend**: Open `http://localhost:3001/health` in your browser
   - You should see: `{"status":"ok","message":"Smart Voyage API is running"}`

3. **Check API Key**: Look at the backend terminal
   - Should show: `📝 Gemini API: ✅ Configured` (if API key is set)
   - Should show: `📝 Gemini API: ❌ Not configured` (if API key is missing)

## 🔑 API Key Configuration

### Option 1: Backend .env File (Recommended)

1. Navigate to `backend/` directory
2. Create or edit `.env` file:
   ```bash
   cd backend
   nano .env
   # or
   code .env
   ```

3. Add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   PORT=3001
   ```

4. Save the file and restart the backend server

### Option 2: Get API Key

1. Visit: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to `backend/.env`

## 🎮 Running the Application

### Development Mode

**Terminal 1 - Frontend:**
```bash
cd /Users/arna/Documents/mini-project-ai
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd /Users/arna/Documents/mini-project-ai/backend
npm start
# OR for auto-reload on file changes:
npm run dev
```

### Production Build

**Build Frontend:**
```bash
cd /Users/arna/Documents/mini-project-ai
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

## 🐛 Troubleshooting

### Issue: Frontend won't start

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Backend won't start

```bash
cd backend
# Check if dependencies are installed
npm list express cors dotenv

# If missing, install them
npm install express cors dotenv @google/generative-ai

# Check if .env file exists
ls -la .env

# Start server
npm start
```

### Issue: API Key not working

1. Check if `.env` file exists in `backend/` directory
2. Verify the API key format: `GEMINI_API_KEY=AIzaSy...`
3. Make sure there are no spaces around the `=` sign
4. Restart the backend server after changing `.env`

### Issue: CORS errors

The backend should have CORS enabled. If you see CORS errors:
- Make sure backend is running on port 3001
- Check `backend/server.js` has `app.use(cors())`

### Issue: Port already in use

**Frontend (port 5173):**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
npm run dev
```

**Backend (port 3001):**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
npm start
```

## 📱 Accessing the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## ✅ Verification Checklist

- [ ] Frontend server running on port 5173
- [ ] Backend server running on port 3001
- [ ] Backend health check returns `{"status":"ok"}`
- [ ] Gemini API key configured (check backend terminal)
- [ ] Can access homepage at http://localhost:5173
- [ ] Navigation works (Explore, Itinerary, Chat pages)
- [ ] AI features work (if API key is configured)

## 🎯 What Each Server Does

### Frontend (Port 5173)
- React application
- User interface
- Makes API calls to backend
- Works without backend (uses mock data)

### Backend (Port 3001)
- Express.js API server
- Handles AI itinerary generation
- Processes AI chat requests
- Requires Gemini API key for real AI features

## 💡 Tips

1. **Keep both terminals open** - You need both servers running
2. **Check terminal output** - Look for error messages
3. **API key is optional** - App works without it (uses mock data)
4. **Backend auto-reload** - Use `npm run dev` in backend for auto-reload
5. **Frontend hot-reload** - Vite automatically reloads on file changes

## 🆘 Still Having Issues?

1. Check Node.js version: `node --version` (should be v16+)
2. Check npm version: `npm --version`
3. Verify both `node_modules` folders exist:
   - `/Users/arna/Documents/mini-project-ai/node_modules`
   - `/Users/arna/Documents/mini-project-ai/backend/node_modules`
4. Check terminal output for specific error messages
5. Make sure ports 5173 and 3001 are not used by other applications

---

**Happy Travel Planning! ✈️🌍**

