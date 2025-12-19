// OpenWeatherMap API service
// Get your free API key from: https://openweathermap.org/api

const WEATHER_API_KEY = 'demo_key_replace_with_your_own' // Replace with your API key
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'

export async function getWeatherByCity(cityName) {
  try {
    // For demo purposes, return mock data if API key is not set
    if (WEATHER_API_KEY === 'demo_key_replace_with_your_own') {
      return getMockWeather(cityName)
    }

    const response = await fetch(
      `${WEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${WEATHER_API_KEY}&units=metric`
    )
    
    if (!response.ok) {
      throw new Error('Weather data not available')
    }
    
    const data = await response.json()
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      feelsLike: Math.round(data.main.feels_like)
    }
  } catch (error) {
    console.error('Error fetching weather:', error)
    return getMockWeather(cityName)
  }
}

export async function getWeatherForecast(cityName) {
  try {
    if (WEATHER_API_KEY === 'demo_key_replace_with_your_own') {
      return getMockForecast()
    }

    const response = await fetch(
      `${WEATHER_BASE_URL}/forecast?q=${encodeURIComponent(cityName)}&appid=${WEATHER_API_KEY}&units=metric`
    )
    
    if (!response.ok) {
      throw new Error('Forecast data not available')
    }
    
    const data = await response.json()
    return data.list.slice(0, 5).map(item => ({
      date: item.dt_txt,
      temperature: Math.round(item.main.temp),
      description: item.weather[0].description,
      icon: item.weather[0].icon
    }))
  } catch (error) {
    console.error('Error fetching forecast:', error)
    return getMockForecast()
  }
}

function getMockWeather(cityName) {
  const temps = [18, 22, 25, 28, 30, 15, 20]
  const descriptions = ['Clear sky', 'Partly cloudy', 'Sunny', 'Cloudy', 'Light rain']
  return {
    city: cityName,
    country: 'XX',
    temperature: temps[Math.floor(Math.random() * temps.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    icon: '01d',
    humidity: 65,
    windSpeed: 3.5,
    feelsLike: 20
  }
}

function getMockForecast() {
  return [
    { date: '2024-12-20 12:00:00', temperature: 22, description: 'Sunny', icon: '01d' },
    { date: '2024-12-21 12:00:00', temperature: 24, description: 'Partly cloudy', icon: '02d' },
    { date: '2024-12-22 12:00:00', temperature: 20, description: 'Cloudy', icon: '03d' },
    { date: '2024-12-23 12:00:00', temperature: 18, description: 'Light rain', icon: '10d' },
    { date: '2024-12-24 12:00:00', temperature: 25, description: 'Clear sky', icon: '01d' }
  ]
}

