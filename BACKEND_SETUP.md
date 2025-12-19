# Backend Setup Guide

## Quick Start

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
```

4. **Add your API keys to `.env`:**
```env
OPENAI_API_KEY=your_key_here
```

5. **Start the server:**
```bash
npm start
```

The backend will run on `http://localhost:3001`

## API Keys Needed

### Required (for AI itineraries):
- **OpenAI API Key**: Get from https://platform.openai.com/api-keys

### Optional (for web search):
- **SerpAPI Key**: Get from https://serpapi.com/ (100 free searches/month)
- OR **Google Custom Search**: Get from https://developers.google.com/custom-search

## Testing

The backend works even without API keys - it will use enhanced mock data. However, for real AI-generated itineraries, you need an OpenAI API key.

## Frontend Connection

The frontend is already configured to connect to `http://localhost:3001`. Just make sure:
1. Backend is running
2. Frontend is running
3. Both are on the same network (localhost)

## Troubleshooting

- **Port already in use**: Change PORT in `.env` to another port (e.g., 3002)
- **CORS errors**: Already configured, but check if backend is running
- **API errors**: Check your API keys are correct in `.env`

