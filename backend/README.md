# Smart Voyage Backend API

Backend server for generating AI-powered travel itineraries using OpenAI and web search APIs.

## Features

- 🤖 **AI-Powered Itineraries**: Uses OpenAI GPT to generate realistic, detailed travel plans
- 🌐 **Web Search Integration**: Fetches real-time information about destinations
- 🔒 **Secure API Keys**: Environment-based configuration
- 📝 **Enhanced Mock Data**: Falls back to smart mock data if APIs are unavailable

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure API Keys

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
PORT=3001

# OpenAI API Key (Required for AI itineraries)
OPENAI_API_KEY=sk-your-openai-key-here

# Optional: Web Search APIs
SERP_API_KEY=your-serpapi-key-here
# OR
GOOGLE_SEARCH_API_KEY=your-google-key-here
GOOGLE_SEARCH_ENGINE_ID=your-engine-id-here
```

### 3. Get API Keys

#### OpenAI API Key (Recommended)
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into `.env`

**Pricing**: Pay-as-you-go, very affordable for development (~$0.01-0.10 per itinerary)

#### SerpAPI (Optional - for web search)
1. Go to [SerpAPI](https://serpapi.com/)
2. Sign up for free account (100 searches/month free)
3. Get your API key
4. Add to `.env`

#### Google Custom Search (Optional - alternative to SerpAPI)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project
3. Enable Custom Search API
4. Create API key and Search Engine ID
5. Add to `.env`

### 4. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

### POST `/api/generate-itinerary`

Generate an AI-powered travel itinerary.

**Request Body:**
```json
{
  "destination": "Paris",
  "duration": "5",
  "budget": "Moderate",
  "travelers": "2",
  "interests": ["Culture", "Food"],
  "travelStyle": "Luxury",
  "startDate": "2025-06-01"
}
```

**Response:**
```json
{
  "destination": "Paris",
  "duration": "5",
  "itinerary": [
    {
      "day": 1,
      "title": "Day 1 in Paris",
      "activities": [...],
      "meals": {...},
      "accommodation": "..."
    }
  ],
  "recommendations": {...}
}
```

### POST `/api/search-destination`

Search for destination information on the web.

**Request Body:**
```json
{
  "query": "best restaurants in Paris"
}
```

**Response:**
```json
{
  "results": [
    {
      "title": "...",
      "snippet": "...",
      "link": "..."
    }
  ],
  "source": "DuckDuckGo"
}
```

## How It Works

1. **With OpenAI API Key**: 
   - Generates real, AI-powered itineraries
   - Creates detailed, destination-specific plans
   - Includes real restaurant and attraction recommendations

2. **Without API Keys**:
   - Uses enhanced mock data
   - Includes destination-specific information
   - Works offline for testing

3. **Web Search**:
   - Uses DuckDuckGo (free, no key needed) by default
   - Can use SerpAPI or Google Custom Search if configured
   - Fetches real-time destination information

## Frontend Integration

The frontend automatically calls the backend API. Make sure:

1. Backend server is running on port 3001
2. Frontend is configured to call `http://localhost:3001`
3. CORS is enabled (already configured)

## Troubleshooting

### "Failed to generate itinerary"
- Check if backend server is running
- Verify API keys in `.env` file
- Check server logs for errors

### "Connection refused"
- Ensure backend is running on port 3001
- Check firewall settings
- Verify CORS configuration

### API Rate Limits
- OpenAI: Check your usage at platform.openai.com
- SerpAPI: Free tier has 100 searches/month
- Consider upgrading plans for production use

## Production Deployment

For production:

1. Use environment variables on your hosting platform
2. Set up proper CORS for your domain
3. Add rate limiting
4. Use a production-grade Node.js server (PM2, etc.)
5. Set up monitoring and logging

## License

MIT

