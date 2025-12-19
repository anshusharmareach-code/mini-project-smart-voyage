# Gemini API Setup Guide

## Quick Setup

1. **Get Your Free Gemini API Key:**
   - Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

2. **Add API Key to the App:**
   - Click the "Add API Key" or "Settings" button in:
     - **Itinerary Page**: For AI-powered itinerary generation
     - **AI Chat Page**: For real-time AI chat responses
   - Paste your API key
   - Click "Save"

3. **That's it!** Your API key is stored locally in your browser and will be used for all AI requests.

## How It Works

- **API Key Storage**: Your key is stored in browser localStorage (never sent to our servers except for API calls)
- **Real-time AI**: Once added, you'll get real AI-generated responses from Google's Gemini
- **Privacy**: Your API key is only used to make requests to Google's API, not stored on our servers

## Features Enabled with Gemini API

### Itinerary Generation
- Real AI-powered travel plans
- Destination-specific recommendations
- Realistic restaurant and attraction suggestions
- Practical travel tips

### AI Chat
- Real-time conversational AI
- Context-aware responses
- Travel-specific knowledge
- Personalized recommendations

## Without API Key

The app still works without an API key:
- Enhanced mock data for itineraries
- Fallback responses for chat
- All other features work normally

## Troubleshooting

- **"API key not working"**: Make sure you copied the full key without spaces
- **"No response"**: Check if backend server is running on port 3001
- **"Connection error"**: Verify your internet connection and backend status

## Get Your Free API Key

Visit: https://aistudio.google.com/app/apikey

The free tier includes generous usage limits perfect for personal use!

