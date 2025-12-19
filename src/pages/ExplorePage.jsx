import { useState, useEffect } from 'react'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'

function ExplorePage() {
  const [destinations, setDestinations] = useState([])
  const [filteredDestinations, setFilteredDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'map'
  const [filters, setFilters] = useState({
    search: '',
    region: '',
    budget: '',
    interest: '',
    aiFilter: ''
  })
  const [aiFilterLoading, setAiFilterLoading] = useState(false)

  const regions = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania']
  const budgets = ['All', 'Budget', 'Moderate', 'Luxury']
  const interests = ['All', 'Beaches', 'Mountains', 'Culture', 'Adventure', 'Food', 'History']

  useEffect(() => {
    fetchDestinations()
  }, [])

  useEffect(() => {
    // Only apply regular filters if AI filter is not active
    if (!filters.aiFilter || !filters.aiFilter.trim()) {
      applyFilters()
    }
  }, [filters, destinations])

  const fetchDestinations = async () => {
    setLoading(true)
    try {
      // Using REST Countries API for real data
      const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,currencies')
      const data = await response.json()
      
      // Transform API data into destination format - Include ALL countries
      const transformed = data
        .filter(country => country.capital && country.capital.length > 0)
        .map(country => ({
          id: country.name.common,
          name: country.capital[0],
          country: country.name.common,
          region: country.region,
          flag: country.flags.emoji,
          population: country.population,
          currency: country.currencies ? Object.keys(country.currencies)[0] : 'N/A',
          budget: ['Budget', 'Moderate', 'Luxury'][Math.floor(Math.random() * 3)],
          interest: ['Beaches', 'Mountains', 'Culture', 'Adventure', 'Food', 'History'][Math.floor(Math.random() * 6)]
        }))
      
      setDestinations(transformed)
      setFilteredDestinations(transformed)
    } catch (error) {
      console.error('Error fetching destinations:', error)
      // Fallback to mock data
      setDestinations(getMockDestinations())
      setFilteredDestinations(getMockDestinations())
    } finally {
      setLoading(false)
    }
  }

  const getMockDestinations = () => {
    return [
      // Major Indian cities
      { id: 'india-1', name: 'New Delhi', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Culture' },
      { id: 'india-2', name: 'Mumbai', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Culture' },
      { id: 'india-3', name: 'Bangalore', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Culture' },
      { id: 'india-4', name: 'Kolkata', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Budget', interest: 'Culture' },
      { id: 'india-5', name: 'Chennai', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Beaches' },
      { id: 'india-6', name: 'Hyderabad', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Food' },
      { id: 'india-7', name: 'Pune', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Culture' },
      { id: 'india-8', name: 'Jaipur', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Budget', interest: 'History' },
      { id: 'india-9', name: 'Goa', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Budget', interest: 'Beaches' },
      { id: 'india-10', name: 'Kerala', country: 'India', region: 'Asia', flag: '🇮🇳', budget: 'Moderate', interest: 'Nature' },
      // Other major destinations
      { id: '1', name: 'Paris', country: 'France', region: 'Europe', flag: '🇫🇷', budget: 'Moderate', interest: 'Culture' },
      { id: '2', name: 'Tokyo', country: 'Japan', region: 'Asia', flag: '🇯🇵', budget: 'Luxury', interest: 'Food' },
      { id: '3', name: 'Bali', country: 'Indonesia', region: 'Asia', flag: '🇮🇩', budget: 'Budget', interest: 'Beaches' },
      { id: '4', name: 'New York', country: 'USA', region: 'Americas', flag: '🇺🇸', budget: 'Luxury', interest: 'Culture' },
      { id: '5', name: 'Dubai', country: 'UAE', region: 'Asia', flag: '🇦🇪', budget: 'Luxury', interest: 'Adventure' },
      { id: '6', name: 'Barcelona', country: 'Spain', region: 'Europe', flag: '🇪🇸', budget: 'Moderate', interest: 'Culture' },
      { id: '7', name: 'Sydney', country: 'Australia', region: 'Oceania', flag: '🇦🇺', budget: 'Moderate', interest: 'Beaches' },
      { id: '8', name: 'Cairo', country: 'Egypt', region: 'Africa', flag: '🇪🇬', budget: 'Budget', interest: 'History' },
      { id: '9', name: 'London', country: 'United Kingdom', region: 'Europe', flag: '🇬🇧', budget: 'Luxury', interest: 'Culture' },
      { id: '10', name: 'Singapore', country: 'Singapore', region: 'Asia', flag: '🇸🇬', budget: 'Luxury', interest: 'Culture' },
      { id: '11', name: 'Bangkok', country: 'Thailand', region: 'Asia', flag: '🇹🇭', budget: 'Budget', interest: 'Food' },
      { id: '12', name: 'Hong Kong', country: 'Hong Kong', region: 'Asia', flag: '🇭🇰', budget: 'Luxury', interest: 'Culture' }
    ]
  }

  const applyFilters = () => {
    // Don't apply regular filters if AI filter is active
    if (filters.aiFilter && filters.aiFilter.trim()) {
      return
    }

    let filtered = [...destinations]

    if (filters.search) {
      filtered = filtered.filter(dest =>
        dest.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        dest.country.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.region && filters.region !== 'All') {
      filtered = filtered.filter(dest => dest.region === filters.region)
    }

    if (filters.budget && filters.budget !== 'All') {
      filtered = filtered.filter(dest => dest.budget === filters.budget)
    }

    if (filters.interest && filters.interest !== 'All') {
      filtered = filtered.filter(dest => dest.interest === filters.interest)
    }

    setFilteredDestinations(filtered)
  }

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAIFilter = async () => {
    if (!filters.aiFilter.trim()) return

    setAiFilterLoading(true)
    try {
      // Call backend API to get AI-filtered destinations
      const response = await fetch('/api/ai-filter-destinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: filters.aiFilter,
          destinations: destinations.map(dest => ({
            name: dest.name,
            country: dest.country,
            region: dest.region,
            budget: dest.budget,
            interest: dest.interest
          }))
        })
      })

      if (!response.ok) {
        throw new Error('AI filter failed')
      }

      const data = await response.json()
      
      // Filter destinations based on AI response
      if (data.matchingDestinations && data.matchingDestinations.length > 0) {
        const matchingNames = data.matchingDestinations.map(d => d.name || d)
        const filtered = destinations.filter(dest => 
          matchingNames.some(name => 
            dest.name.toLowerCase().includes(name.toLowerCase()) ||
            dest.country.toLowerCase().includes(name.toLowerCase())
          )
        )
        setFilteredDestinations(filtered)
      } else {
        // If AI doesn't return specific matches, apply smart filtering based on keywords
        applyAISmartFilter(filters.aiFilter)
      }
    } catch (error) {
      console.error('AI filter error:', error)
      // Fallback to smart keyword-based filtering
      applyAISmartFilter(filters.aiFilter)
    } finally {
      setAiFilterLoading(false)
    }
  }

  const applyAISmartFilter = (query) => {
    const lowerQuery = query.toLowerCase()
    let filtered = [...destinations]

    // Extract keywords from query
    const keywords = {
      budget: lowerQuery.includes('budget') || lowerQuery.includes('cheap') || lowerQuery.includes('affordable'),
      luxury: lowerQuery.includes('luxury') || lowerQuery.includes('expensive') || lowerQuery.includes('high-end'),
      beach: lowerQuery.includes('beach') || lowerQuery.includes('coastal') || lowerQuery.includes('seaside'),
      mountain: lowerQuery.includes('mountain') || lowerQuery.includes('hiking') || lowerQuery.includes('alpine'),
      culture: lowerQuery.includes('culture') || lowerQuery.includes('historical') || lowerQuery.includes('heritage'),
      food: lowerQuery.includes('food') || lowerQuery.includes('cuisine') || lowerQuery.includes('culinary'),
      adventure: lowerQuery.includes('adventure') || lowerQuery.includes('outdoor') || lowerQuery.includes('sports')
    }

    // Apply filters based on keywords
    if (keywords.budget) {
      filtered = filtered.filter(d => d.budget === 'Budget')
    } else if (keywords.luxury) {
      filtered = filtered.filter(d => d.budget === 'Luxury')
    }

    if (keywords.beach) {
      filtered = filtered.filter(d => d.interest === 'Beaches')
    } else if (keywords.mountain) {
      filtered = filtered.filter(d => d.interest === 'Mountains')
    } else if (keywords.culture) {
      filtered = filtered.filter(d => d.interest === 'Culture' || d.interest === 'History')
    } else if (keywords.food) {
      filtered = filtered.filter(d => d.interest === 'Food')
    } else if (keywords.adventure) {
      filtered = filtered.filter(d => d.interest === 'Adventure')
    }

    // Check for region mentions
    if (lowerQuery.includes('asia') || lowerQuery.includes('asian')) {
      filtered = filtered.filter(d => d.region === 'Asia')
    } else if (lowerQuery.includes('europe') || lowerQuery.includes('european')) {
      filtered = filtered.filter(d => d.region === 'Europe')
    } else if (lowerQuery.includes('america') || lowerQuery.includes('american')) {
      filtered = filtered.filter(d => d.region === 'Americas')
    } else if (lowerQuery.includes('africa') || lowerQuery.includes('african')) {
      filtered = filtered.filter(d => d.region === 'Africa')
    }

    setFilteredDestinations(filtered)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Explore Destinations</h1>
          <p className="text-gray-600">Discover amazing places around the world</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter Destinations</h2>
          
          {/* AI Filter */}
          <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                AI-Powered Filter
              </span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Describe what you're looking for... (e.g., 'beach destinations in Asia', 'budget-friendly European cities', 'places with great food')"
                value={filters.aiFilter}
                onChange={(e) => handleFilterChange('aiFilter', e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && filters.aiFilter.trim()) {
                    handleAIFilter()
                  }
                }}
                className="flex-1 px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                disabled={aiFilterLoading}
              />
              <button
                onClick={handleAIFilter}
                disabled={aiFilterLoading || !filters.aiFilter.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {aiFilterLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Filtering...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Apply AI Filter</span>
                  </>
                )}
              </button>
              {filters.aiFilter && (
                <button
                  onClick={() => handleFilterChange('aiFilter', '')}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Clear
                </button>
              )}
            </div>
            {filters.aiFilter && (
              <p className="text-xs text-gray-600 mt-2">
                AI will analyze your description and filter destinations accordingly
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search destinations..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                value={filters.region}
                onChange={(e) => handleFilterChange('region', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {regions.map(region => (
                  <option key={region} value={region === 'All' ? '' : region}>{region}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
              <select
                value={filters.budget}
                onChange={(e) => handleFilterChange('budget', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {budgets.map(budget => (
                  <option key={budget} value={budget === 'All' ? '' : budget}>{budget}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interest</label>
              <select
                value={filters.interest}
                onChange={(e) => handleFilterChange('interest', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {interests.map(interest => (
                  <option key={interest} value={interest === 'All' ? '' : interest}>{interest}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="mb-4 flex items-center justify-between">
          <div className="text-gray-600">
            Found {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-md transition ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-md transition ${
                viewMode === 'map'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading destinations...</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDestinations.map(dest => (
                    <DestinationCard key={dest.id} destination={dest} />
                  ))}
                </div>
                {filteredDestinations.length === 0 && (
                  <div className="text-center py-20">
                    <p className="text-gray-600 text-lg">No destinations found matching your filters.</p>
                    <button
                      onClick={() => setFilters({ search: '', region: '', budget: '', interest: '' })}
                      className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </>
            ) : (
              <DestinationMap destinations={filteredDestinations} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default ExplorePage

