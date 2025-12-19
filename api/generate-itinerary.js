import { generateItinerary } from '../backend/services/itineraryService.js'

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const {
      destination,
      duration,
      budget,
      travelers,
      interests,
      travelStyle,
      startDate
    } = req.body

    // Validate required fields
    if (!destination || !duration) {
      return res.status(400).json({
        error: 'Destination and duration are required'
      })
    }

    // Generate itinerary using Gemini AI
    const itinerary = await generateItinerary({
      destination,
      duration: parseInt(duration),
      budget: budget || 'Moderate',
      travelers: travelers || '1',
      interests: interests || [],
      travelStyle: travelStyle || '',
      startDate: startDate || ''
    })

    res.status(200).json(itinerary)
  } catch (error) {
    console.error('Error generating itinerary:', error)
    res.status(500).json({
      error: 'Failed to generate itinerary',
      message: error.message
    })
  }
}

