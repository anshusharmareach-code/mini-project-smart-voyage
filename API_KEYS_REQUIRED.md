# API Keys Required - Complete Guide

## 🔑 Required API Keys (For Full Functionality)

### 1. **Gemini API Key** ⭐ (Recommended)
**What it's for:**
- Real-time AI-generated travel itineraries
- Real-time AI chat responses
- Destination-specific recommendations

**Where to get it:**
- Visit: https://aistudio.google.com/app/apikey
- Sign in with Google account
- Click "Create API Key"
- Copy the key

**Where to add it:**
- **Frontend**: Click "Add API Key" button in:
  - Itinerary Page (top of form)
  - Chat Page (top right corner)
- **Backend** (optional): Add to `backend/.env`:
  ```env
  GEMINI_API_KEY=your_key_here
  ```

**Free tier:** Yes, generous free usage limits

**Without it:** App works with enhanced mock data

---

### 2. **Firebase Configuration** ⭐ (For Login/Signup)
**What it's for:**
- User authentication (login/signup)
- Storing user data in database
- User profile management

**What you need:**
1. Firebase Project
2. Firebase Config (not just a key, but full config object)

**Where to get it:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing
3. Enable Authentication → Email/Password
4. Create Firestore Database
5. Go to Project Settings → Your apps → Web app
6. Copy the `firebaseConfig` object

**Where to add it:**
- File: `src/firebase/config.js`
- Replace the config object:
  ```javascript
  const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
  }
  ```

**Free tier:** Yes, generous free tier

**Without it:** Login/signup won't work (but rest of app works)

---

## 🎯 Optional API Keys (Enhanced Features)

### 3. **OpenWeatherMap API Key** (Optional)
**What it's for:**
- Real weather data for destinations
- Weather forecasts

**Where to get it:**
- Visit: https://openweathermap.org/api
- Sign up (free)
- Get API key

**Where to add it:**
- File: `src/services/weatherApi.js`
- Replace: `const WEATHER_API_KEY = 'your_key_here'`

**Free tier:** 1,000 calls/day free

**Without it:** Uses mock weather data

---

### 4. **Unsplash API Key** (Optional)
**What it's for:**
- Beautiful travel destination images
- High-quality photos for homepage and explore page

**Where to get it:**
- Visit: https://unsplash.com/developers
- Create developer account
- Create application
- Get Access Key

**Where to add it:**
- File: `src/services/imageApi.js`
- Replace: `const UNSPLASH_ACCESS_KEY = 'your_key_here'`

**Free tier:** 50 requests/hour free

**Without it:** Uses placeholder images (still looks good)

---

### 5. **Web Search APIs** (Optional)
**What it's for:**
- Real-time web search for destinations
- Additional destination information

**Options:**
- **SerpAPI**: https://serpapi.com/ (100 free searches/month)
- **Google Custom Search**: https://developers.google.com/custom-search (100 free/day)

**Where to add:**
- Backend `.env` file:
  ```env
  SERP_API_KEY=your_key_here
  # OR
  GOOGLE_SEARCH_API_KEY=your_key_here
  GOOGLE_SEARCH_ENGINE_ID=your_engine_id_here
  ```

**Without it:** Uses DuckDuckGo (free, no key needed)

---

## 📋 Quick Setup Checklist

### Minimum Setup (App Works, Basic Features)
- ✅ No API keys needed - everything works with mock/fallback data

### Recommended Setup (Full Features)
- ✅ **Gemini API Key** - For real AI itineraries and chat
- ✅ **Firebase Config** - For login/signup functionality

### Full Setup (All Enhanced Features)
- ✅ Gemini API Key
- ✅ Firebase Config
- ✅ OpenWeatherMap API Key (for real weather)
- ✅ Unsplash API Key (for beautiful images)
- ✅ Web Search API (optional, DuckDuckGo works without key)

---

## 🚀 Quick Start Guide

### Step 1: Essential Setup (5 minutes)
1. Get Gemini API key from https://aistudio.google.com/app/apikey
2. Add it in the app (Itinerary or Chat page)
3. Done! You now have real AI features

### Step 2: User Authentication (10 minutes)
1. Create Firebase project at https://console.firebase.google.com/
2. Enable Email/Password authentication
3. Create Firestore database
4. Copy firebaseConfig to `src/firebase/config.js`
5. Done! Users can now sign up and login

### Step 3: Enhanced Features (Optional)
- Add weather API for real weather data
- Add Unsplash for better images
- Add web search for more information

---

## 💡 Summary

**Minimum to get started:**
- Nothing! App works with mock data

**For real AI features:**
- Gemini API Key (add in frontend)

**For user accounts:**
- Firebase Config (add in `src/firebase/config.js`)

**For enhanced experience:**
- OpenWeatherMap (real weather)
- Unsplash (better images)

All other features work without additional keys!

