import { useState } from 'react'

function TravelForm({ onPlanGenerated, loading, setLoading }) {
  const [formData, setFormData] = useState({
    destination: '',
    duration: '',
    budget: '',
    travelers: '1',
    interests: [],
    travelStyle: '',
    startDate: ''
  })

  const interestsOptions = [
    'Beaches', 'Mountains', 'Culture', 'Food', 'Adventure', 
    'History', 'Nightlife', 'Nature', 'Shopping', 'Relaxation'
  ]

  const travelStyles = [
    'Budget-friendly', 'Luxury', 'Backpacking', 'Family-friendly', 
    'Romantic', 'Solo travel', 'Group travel'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate date range
    if (formData.startDate) {
      const selectedDate = new Date(formData.startDate)
      const minDate = new Date('2025-12-21')
      const maxDate = new Date('2026-07-01')
      
      if (selectedDate < minDate || selectedDate > maxDate) {
        alert('Please select a date between December 21, 2025 and July 1, 2026')
        setLoading(false)
        return
      }
    }
    
    setLoading(true)

    try {
      // Call backend API for real AI-generated itinerary with Gemini
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to generate itinerary')
      }

      const plan = await response.json()
      setLoading(false)
      onPlanGenerated(plan)
    } catch (error) {
      console.error('Error generating itinerary:', error)
      // Fallback to local generation if backend is unavailable
      const plan = generateTravelPlan(formData)
      setLoading(false)
      onPlanGenerated(plan)
    }
  }

  const generateTravelPlan = (data) => {
    // Mock AI-generated travel plan
    const days = parseInt(data.duration) || 3
    const itinerary = []
    
    for (let i = 1; i <= days; i++) {
      itinerary.push({
        day: i,
        title: `Day ${i} in ${data.destination || 'Your Destination'}`,
        activities: [
          `Morning: Explore local attractions and immerse yourself in the culture`,
          `Afternoon: ${data.interests.length > 0 ? `Enjoy ${data.interests[0]} activities` : 'Discover hidden gems'}`,
          `Evening: Experience local cuisine and nightlife`
        ],
        meals: {
          breakfast: 'Local café or hotel breakfast',
          lunch: 'Traditional restaurant',
          dinner: 'Fine dining or street food experience'
        },
        accommodation: i === 1 ? `${data.travelStyle || 'Comfortable'} hotel in city center` : 'Continue at hotel'
      })
    }

    return {
      destination: data.destination || 'Your Destination',
      duration: data.duration || '3',
      budget: data.budget || 'Moderate',
      travelers: data.travelers,
      interests: data.interests,
      travelStyle: data.travelStyle,
      startDate: data.startDate,
      itinerary,
      recommendations: {
        mustSee: [
          'Historic city center',
          'Local markets',
          'Scenic viewpoints',
          'Cultural museums'
        ],
        tips: [
          'Book accommodations in advance',
          'Try local transportation',
          'Learn basic local phrases',
          'Keep emergency contacts handy'
        ],
        packing: [
          'Weather-appropriate clothing',
          'Comfortable walking shoes',
          'Travel adapter',
          'Essential documents'
        ]
      }
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Plan Your Dream Trip</h2>
        <p className="text-gray-600 mb-8">Tell us about your travel preferences and let AI create a personalized itinerary</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination *
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                placeholder="e.g., Paris, Tokyo, Bali"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (days) *
              </label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
                min="1"
                max="30"
                placeholder="e.g., 5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">Select budget range</option>
                <option value="Budget">Budget ($500-$1000)</option>
                <option value="Moderate">Moderate ($1000-$3000)</option>
                <option value="Luxury">Luxury ($3000+)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Travelers
              </label>
              <input
                type="number"
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}
                min="1"
                max="20"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                min="2025-12-21"
                max="2026-07-01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              <p className="text-sm text-gray-500 mt-1">
                Select a date between December 21, 2025 and July 1, 2026
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Travel Style
              </label>
              <select
                name="travelStyle"
                value={formData.travelStyle}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">Select travel style</option>
                {travelStyles.map(style => (
                  <option key={style} value={style}>{style}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Interests (select all that apply)
            </label>
            <div className="flex flex-wrap gap-3">
              {interestsOptions.map(interest => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => handleInterestToggle(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    formData.interests.includes(interest)
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Generating your travel plan...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Generate AI Travel Plan</span>
              </>
            )}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Personalized Itinerary</h3>
          <p className="text-sm text-gray-600">Get a custom day-by-day plan tailored to your preferences</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Budget Optimized</h3>
          <p className="text-sm text-gray-600">Smart recommendations that fit your budget</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
          <p className="text-sm text-gray-600">Leverage AI to discover hidden gems and local insights</p>
        </div>
      </div>
    </div>
  )
}

export default TravelForm

