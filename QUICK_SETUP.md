# Quick Setup Guide - What You Need

## ✅ Required for Full Functionality

### 1. **Gemini API Key** (For AI Features)
**Get it here:** https://aistudio.google.com/app/apikey

**How to add:**
- Open the app
- Go to **Itinerary** or **Chat** page
- Click **"Add API Key"** button
- Paste your key and save

**What it enables:**
- ✅ Real AI-generated travel itineraries
- ✅ Real-time AI chat responses
- ✅ Smart, destination-specific recommendations

**Free?** Yes! Generous free tier

---

### 2. **Firebase Configuration** (For Login/Signup)
**Get it here:** https://console.firebase.google.com/

**What you need to do:**
1. Create Firebase project
2. Enable Email/Password authentication
3. Create Firestore database
4. Copy the `firebaseConfig` object

**Where to add:**
- File: `src/firebase/config.js`
- Replace the placeholder config with your actual config

**What it enables:**
- ✅ User registration and login
- ✅ User data storage
- ✅ User profile in navbar

**Free?** Yes! Generous free tier

---

## 🎯 That's It!

**For basic functionality:** Nothing needed - app works with mock data

**For full functionality:** Just Gemini API key + Firebase config

---

## 📝 Optional (Enhanced Features)

These are **NOT required** but make the experience better:

- **OpenWeatherMap API** - Real weather data (has mock fallback)
- **Unsplash API** - Better images (has placeholder fallback)
- **Web Search API** - Enhanced search (has DuckDuckGo fallback)

---

## 🚀 Quick Start (2 Steps)

### Step 1: Add Gemini API Key (2 minutes)
1. Get key from: https://aistudio.google.com/app/apikey
2. In app: Itinerary page → Click "Add Gemini API Key"
3. Paste and save

### Step 2: Add Firebase Config (5 minutes)
1. Create project at: https://console.firebase.google.com/
2. Enable Authentication and Firestore
3. Copy config to `src/firebase/config.js`

**Done!** You now have full functionality.

---

## 📋 Summary

| Feature | Required? | What You Need |
|---------|----------|---------------|
| **AI Itineraries** | Optional | Gemini API Key |
| **AI Chat** | Optional | Gemini API Key |
| **Login/Signup** | Optional | Firebase Config |
| **Weather** | No | Works with mock data |
| **Images** | No | Works with placeholders |
| **Maps** | No | Free OpenStreetMap |
| **Destinations** | No | Free REST Countries API |

**Bottom line:** Only **Gemini API key** and **Firebase config** if you want real AI and user accounts. Everything else works without additional keys!

