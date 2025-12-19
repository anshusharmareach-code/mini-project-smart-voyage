# API Keys Setup Instructions

## Weather API (OpenWeatherMap)

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key
5. Open `src/services/weatherApi.js`
6. Replace `'demo_key_replace_with_your_own'` with your actual API key:

```javascript
const WEATHER_API_KEY = 'your_actual_api_key_here'
```

**Free tier includes:**
- 1,000 API calls per day
- Current weather data
- 5-day/3-hour forecast

## Unsplash API (For Beautiful Images)

1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Create a developer account
3. Create a new application
4. Copy your Access Key
5. Open `src/services/imageApi.js`
6. Replace `'demo_key_replace_with_your_own'` with your actual access key:

```javascript
const UNSPLASH_ACCESS_KEY = 'your_actual_access_key_here'
```

**Free tier includes:**
- 50 requests per hour
- High-quality travel images
- No attribution required for API usage

## Current Status

The app works with **demo/mock data** if API keys are not set. This allows you to:
- Test all features immediately
- See how the app works
- Add API keys later for real data

## Notes

- Both APIs have generous free tiers perfect for development
- Images will use placeholder URLs if Unsplash key is not set
- Weather will use mock data if OpenWeatherMap key is not set
- All features work without API keys, just with demo data

