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
    const { query, destinations } = req.body

    if (!query || !destinations) {
      return res.status(400).json({
        error: 'Query and destinations are required'
      })
    }

    // Use Gemini to filter destinations
    const { generateText } = await import('../backend/services/geminiService.js')
    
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
        res.status(200).json({
          matchingDestinations: matchingDestinations,
          query: query
        })
      } else {
        res.status(200).json({
          matchingDestinations: [],
          query: query
        })
      }
    } catch (error) {
      console.error('Error in AI filter:', error)
      res.status(200).json({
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
}

