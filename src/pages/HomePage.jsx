import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getTravelImages, getDestinationImage } from '../services/imageApi'

function HomePage() {
  const [heroImages, setHeroImages] = useState([])
  const [destinationImages, setDestinationImages] = useState({})

  useEffect(() => {
    loadHeroImages()
    loadDestinationImages()
  }, [])

  const loadHeroImages = async () => {
    // Get diverse, attractive travel images
    const queries = [
      'beautiful travel destination',
      'amazing vacation spot',
      'stunning landscape travel'
    ]
    const randomQuery = queries[Math.floor(Math.random() * queries.length)]
    const images = await getTravelImages(randomQuery, 3)
    setHeroImages(images)
  }

  const loadDestinationImages = async () => {
    const images = {}
    for (const dest of popularDestinations) {
      // Use getDestinationImage for better, destination-specific images
      const imageData = await getDestinationImage(dest.name, dest.country)
      images[dest.name] = imageData
    }
    setDestinationImages(images)
  }

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'AI-Powered Planning',
      description: 'Get personalized travel recommendations powered by advanced AI algorithms'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Budget Optimized',
      description: 'Smart suggestions that fit your budget without compromising on experiences'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Global Destinations',
      description: 'Explore thousands of destinations worldwide with detailed information'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      title: 'Custom Itineraries',
      description: 'Build and customize your perfect travel itinerary day by day'
    }
  ]

  const popularDestinations = [
    { name: 'Paris', country: 'France', image: '🇫🇷' },
    { name: 'Tokyo', country: 'Japan', image: '🇯🇵' },
    { name: 'Bali', country: 'Indonesia', image: '🇮🇩' },
    { name: 'New York', country: 'USA', image: '🇺🇸' },
    { name: 'Dubai', country: 'UAE', image: '🇦🇪' },
    { name: 'Barcelona', country: 'Spain', image: '🇪🇸' }
  ]

  return (
    <div className="min-h-screen relative">
      {/* Hero Section with Animated Globe Background */}
      <section className="relative text-white py-20 overflow-hidden z-10 min-h-[600px] flex items-center">
        {/* 3D Animated Globe Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* 3D Globe Image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="globe-3d" style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img
                src="https://images.unsplash.com/photo-1614730321146-b6fa89a3af80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
                alt="Globe"
                className="w-full h-full object-cover opacity-50"
                style={{
                  width: '120%',
                  height: '120%',
                  objectPosition: 'center',
                  filter: 'brightness(0.9) contrast(1.1)'
                }}
                onError={(e) => {
                  // Try fallback image
                  e.target.src = "https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                  e.target.onerror = () => {
                    // If both fail, show 3D SVG globe
                    e.target.style.display = 'none'
                    const svgGlobe = e.target.nextElementSibling
                    if (svgGlobe) svgGlobe.style.display = 'block'
                  }
                }}
              />
              {/* 3D SVG Globe Fallback */}
              <svg 
                width="100%" 
                height="100%" 
                viewBox="0 0 800 800" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                className="absolute inset-0 w-full h-full opacity-50"
                style={{ 
                  display: 'none',
                  filter: 'drop-shadow(0 0 30px rgba(59, 130, 246, 0.3))'
                }}
              >
                <defs>
                  <radialGradient id="globeGradient" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#1e40af" stopOpacity="0.1"/>
                  </radialGradient>
                </defs>
                <circle cx="400" cy="400" r="350" stroke="url(#globeGradient)" strokeWidth="3" fill="none" opacity="0.4"/>
                <ellipse cx="400" cy="400" rx="350" ry="200" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <ellipse cx="400" cy="400" rx="200" ry="350" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M 50 400 Q 200 300, 400 400 T 750 400" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M 50 400 Q 200 500, 400 400 T 750 400" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M 400 50 Q 300 200, 400 400 T 400 750" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M 400 50 Q 500 200, 400 400 T 400 750" stroke="url(#globeGradient)" strokeWidth="2" fill="none" opacity="0.3"/>
                <circle cx="200" cy="300" r="40" fill="url(#globeGradient)" opacity="0.4"/>
                <circle cx="600" cy="300" r="40" fill="url(#globeGradient)" opacity="0.4"/>
                <circle cx="200" cy="500" r="40" fill="url(#globeGradient)" opacity="0.4"/>
                <circle cx="600" cy="500" r="40" fill="url(#globeGradient)" opacity="0.4"/>
                <circle cx="400" cy="250" r="35" fill="url(#globeGradient)" opacity="0.4"/>
                <circle cx="400" cy="550" r="35" fill="url(#globeGradient)" opacity="0.4"/>
              </svg>
            </div>
          </div>
          {/* Subtle gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/10"></div>
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-blue-900 drop-shadow-2xl" style={{
              textShadow: '0 4px 20px rgba(255, 255, 255, 0.8), 0 2px 10px rgba(255, 255, 255, 0.6), 0 0 40px rgba(59, 130, 246, 0.3)'
            }}>
              Plan Your Perfect Trip
              <span className="block text-4xl md:text-5xl mt-2 text-blue-700" style={{
                textShadow: '0 3px 15px rgba(255, 255, 255, 0.7), 0 0 30px rgba(59, 130, 246, 0.2)'
              }}>
                with AI-Powered Intelligence
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-900 drop-shadow-lg font-medium" style={{
              textShadow: '0 2px 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(59, 130, 246, 0.15)'
            }}>
              Discover amazing destinations, create custom itineraries, and get personalized travel recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/explore"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Explore Destinations
              </Link>
              <Link
                to="/itinerary"
                className="px-8 py-4 bg-white border-2 border-gray-300 text-black rounded-lg font-semibold text-lg hover:bg-gray-50 hover:border-gray-400 transition-all shadow-lg"
              >
                Create Itinerary
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Smart Voyage?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to plan your perfect trip in one place
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative z-10">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Popular Destinations</h2>
            <p className="text-xl text-gray-600">Start exploring these amazing places</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {popularDestinations.map((dest, index) => (
              <Link
                key={index}
                to="/explore"
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 text-center group"
              >
                {destinationImages[dest.name] ? (
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={destinationImages[dest.name].url}
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 text-2xl">{dest.image}</div>
                  </div>
                ) : (
                  <div className="h-32 bg-blue-100 flex items-center justify-center">
                    <div className="text-5xl">{dest.image}</div>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition">
                    {dest.name}
                  </h3>
                  <p className="text-sm text-gray-500">{dest.country}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white relative z-10">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 max-w-7xl text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Let AI help you create the perfect travel experience
          </p>
          <Link
            to="/chat"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Chat with AI Assistant
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage

