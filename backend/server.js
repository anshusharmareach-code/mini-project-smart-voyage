import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { generateItinerary } from './services/itineraryService.js'
import { searchWeb } from './services/webSearchService.js'
import { chatWithAI } from './services/chatService.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Smart Voyage API is running' })
})

// Test Gemini API connection
app.get('/api/test-gemini', async (req, res) => {
  try {
    const { generateText } = await import('./services/geminiService.js')
    const testResponse = await generateText('Say "Hello, Gemini API is working!" in one sentence.')
    res.json({ 
      status: 'success', 
      message: 'Gemini API is working',
      response: testResponse 
    })
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Gemini API test failed',
      error: error.message,
      details: {
        code: error.code,
        status: error.status,
        statusCode: error.statusCode
      }
    })
  }
})

// Generate AI-powered itinerary
app.post('/api/generate-itinerary', async (req, res) => {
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

    // Generate itinerary using Gemini AI (uses .env GEMINI_API_KEY)
    const itinerary = await generateItinerary({
      destination,
      duration: parseInt(duration),
      budget: budget || 'Moderate',
      travelers: travelers || '1',
      interests: interests || [],
      travelStyle: travelStyle || '',
      startDate: startDate || ''
    })

    res.json(itinerary)
  } catch (error) {
    console.error('Error generating itinerary:', error)
    res.status(500).json({
      error: 'Failed to generate itinerary',
      message: error.message
    })
  }
})

// AI Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: 'Messages array is required'
      })
    }

    // Chat with Gemini AI (uses .env GEMINI_API_KEY)
    const response = await chatWithAI(messages)

    res.json({
      role: 'assistant',
      content: response
    })
  } catch (error) {
    console.error('Error in chat:', error)
    res.status(500).json({
      error: 'Failed to get chat response',
      message: error.message
    })
  }
})

// Web search for destination information
app.post('/api/search-destination', async (req, res) => {
  try {
    const { query } = req.body

    if (!query) {
      return res.status(400).json({
        error: 'Search query is required'
      })
    }

    const results = await searchWeb(query)
    res.json(results)
  } catch (error) {
    console.error('Error searching web:', error)
    res.status(500).json({
      error: 'Failed to search web',
      message: error.message
    })
  }
})

// AI-based destination filtering
app.post('/api/ai-filter-destinations', async (req, res) => {
  try {
    const { query, destinations } = req.body

    if (!query || !destinations) {
      return res.status(400).json({
        error: 'Query and destinations are required'
      })
    }

    // Use Gemini to filter destinations based on natural language query
    const { generateText } = await import('./services/geminiService.js')
    
    const prompt = `You are a travel destination filter. Based on the user's query, return a JSON array of destination names that match their description.

User Query: "${query}"

Available Destinations:
${JSON.stringify(destinations.slice(0, 50), null, 2)}

Return ONLY a JSON array of destination names (just the "name" field) that match the user's query. If no destinations match, return an empty array [].

Example format: ["Paris", "Tokyo", "Bali"]

JSON array:`

    try {
      const response = await generateText(prompt)
      
      // Try to extract JSON from response
      let jsonMatch = response.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        const matchingDestinations = JSON.parse(jsonMatch[0])
        res.json({
          matchingDestinations: matchingDestinations,
          query: query
        })
      } else {
        // Fallback: return empty array
        res.json({
          matchingDestinations: [],
          query: query
        })
      }
    } catch (error) {
      console.error('Error in AI filter:', error)
      // Return empty array on error
      res.json({
        matchingDestinations: [],
        query: query
      })
    }
  } catch (error) {
    console.error('Error in AI filter endpoint:', error)
    res.status(500).json({
      error: 'Failed to filter destinations',
      message: error.message
    })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Smart Voyage API server running on http://localhost:${PORT}`)
  const hasApiKey = process.env.GEMINI_API_KEY && 
                    process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here' && 
                    process.env.GEMINI_API_KEY.trim() !== ''
  console.log(`📝 Gemini API: ${hasApiKey ? '✅ Configured' : '❌ Not configured (add GEMINI_API_KEY to backend/.env)'}`)
  if (hasApiKey) {
    console.log(`   Using model: gemini-2.5-flash`)
  }
  console.log(`📝 Firebase: Configure in src/firebase/config.js for user authentication`)
})
