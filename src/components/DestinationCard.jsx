import { useState, useEffect } from 'react'
import { getWeatherByCity } from '../services/weatherApi'
import { getDestinationImage } from '../services/imageApi'

function DestinationCard({ destination }) {
  const [weather, setWeather] = useState(null)
  const [image, setImage] = useState(null)
  const [loadingWeather, setLoadingWeather] = useState(true)
  const [loadingImage, setLoadingImage] = useState(true)

  useEffect(() => {
    loadWeather()
    loadImage()
  }, [destination])

  const loadWeather = async () => {
    try {
      const weatherData = await getWeatherByCity(destination.name)
      setWeather(weatherData)
    } catch (error) {
      console.error('Error loading weather:', error)
    } finally {
      setLoadingWeather(false)
    }
  }

  const loadImage = async () => {
    try {
      // Add a small delay to ensure variety in images
      const imageData = await getDestinationImage(destination.name, destination.country)
      setImage(imageData)
    } catch (error) {
      console.error('Error loading image:', error)
    } finally {
      setLoadingImage(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 overflow-hidden">
      {!loadingImage && image && (
        <div className="relative h-56 overflow-hidden group">
          <img
            src={image.url}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute top-3 right-3 text-4xl drop-shadow-lg">{destination.flag}</div>
          <div className="absolute bottom-3 right-3">
            <div className={`text-xs px-3 py-1 rounded-full backdrop-blur-sm ${
              destination.budget === 'Luxury' ? 'bg-white/90 text-blue-700' :
              destination.budget === 'Moderate' ? 'bg-white/90 text-blue-700' :
              'bg-white/90 text-green-700'
            }`}>
              {destination.budget}
            </div>
          </div>
        </div>
      )}
      {loadingImage && (
        <div className="h-48 bg-gray-200 animate-pulse flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{destination.name}</h3>
        <p className="text-gray-600 mb-4">{destination.country}</p>
        
        {!loadingWeather && weather && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Current Weather</div>
                <div className="text-2xl font-bold text-gray-800">{weather.temperature}°C</div>
                <div className="text-xs text-gray-500 capitalize">{weather.description}</div>
              </div>
              {weather.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt={weather.description}
                  className="w-16 h-16"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              )}
            </div>
            <div className="mt-2 flex items-center space-x-4 text-xs text-gray-600">
              <span>Feels like: {weather.feelsLike}°C</span>
              <span>Humidity: {weather.humidity}%</span>
            </div>
          </div>
        )}
        {loadingWeather && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg animate-pulse">
            <div className="h-16"></div>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center text-gray-500">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {destination.interest}
          </span>
          {destination.population && (
            <span className="text-gray-500">
              {Math.round(destination.population / 1000000)}M people
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default DestinationCard

