import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import TravelForm from '../components/TravelForm'
import TravelResults from '../components/TravelResults'

function ItineraryPage() {
  const [travelPlan, setTravelPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  const handlePlanGenerated = (plan) => {
    setTravelPlan(plan)
  }

  const handleReset = () => {
    setTravelPlan(null)
  }

  // If user is not logged in, show login prompt
  if (!currentUser) {
    return (
      <div className="min-h-screen py-8 relative" style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="container mx-auto px-4 max-w-6xl relative z-10 flex items-center justify-center min-h-[80vh]">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 max-w-md text-center">
            <div className="mb-6">
              <svg className="w-16 h-16 mx-auto text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Login Required</h1>
              <p className="text-gray-600 mb-6">
                You need to be logged in to create an itinerary. Please sign in or create an account to continue.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                state={{ from: '/itinerary' }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                state={{ from: '/itinerary' }}
                className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                Sign Up
              </Link>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Don't worry! You can still explore destinations and chat with AI without logging in.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 relative" style={{
      backgroundImage: `url("https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed'
    }}>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {!travelPlan ? (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-2xl">Create Your Itinerary</h1>
              <p className="text-white/90 text-lg drop-shadow-lg">Build a personalized travel plan with AI assistance</p>
            </div>
            <TravelForm 
              onPlanGenerated={handlePlanGenerated}
              loading={loading}
              setLoading={setLoading}
            />
          </div>
        ) : (
          <TravelResults 
            plan={travelPlan}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  )
}

export default ItineraryPage

