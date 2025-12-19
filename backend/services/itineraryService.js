import { generateStructuredResponse, initializeGemini } from './geminiService.js'
import dotenv from 'dotenv'

dotenv.config()

// Initialize Gemini if API key is provided
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here' && process.env.GEMINI_API_KEY.trim() !== '') {
  const initialized = initializeGemini(process.env.GEMINI_API_KEY)
  if (initialized) {
    console.log('✅ Gemini AI initialized in itineraryService')
  }
}

// Generate real AI-powered itinerary using Gemini
export async function generateItinerary(params) {
  const {
    destination,
    duration,
    budget,
    travelers,
    interests,
    travelStyle,
    startDate
  } = params

  // If Gemini is not available, use enhanced mock data
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here' || process.env.GEMINI_API_KEY.trim() === '') {
    console.log('⚠️  Gemini API key not configured, using enhanced mock data')
    return generateEnhancedMockItinerary(params)
  }

  try {
    // Create a detailed prompt for Gemini
    const prompt = createItineraryPrompt(params)
    console.log(`📝 Generating itinerary for: ${params.destination} (${params.duration} days, ${params.budget} budget)`)

    // Define the expected JSON schema with destination-specific examples
    const schema = {
      itinerary: [
        {
          day: 1,
          title: `Day 1: Arrival and First Impressions of ${params.destination}`,
          activities: [
            `Morning: Visit [specific landmark/attraction in ${params.destination}]`,
            `Afternoon: Explore [specific area/neighborhood in ${params.destination}]`,
            `Evening: Experience [specific cultural activity in ${params.destination}]`
          ],
          meals: {
            breakfast: `[Specific restaurant name in ${params.destination}]`,
            lunch: `[Specific restaurant name in ${params.destination}]`,
            dinner: `[Specific restaurant name in ${params.destination}]`
          },
          accommodation: `[Specific hotel/accommodation name in ${params.destination}]`
        }
      ],
      recommendations: {
        mustSee: [
          `[Specific attraction 1 unique to ${params.destination}]`,
          `[Specific attraction 2 unique to ${params.destination}]`,
          `[Specific attraction 3 unique to ${params.destination}]`,
          `[Specific attraction 4 unique to ${params.destination}]`
        ],
        tips: [
          `[Tip 1 specific to ${params.destination}]`,
          `[Tip 2 specific to ${params.destination}]`,
          `[Tip 3 specific to ${params.destination}]`,
          `[Tip 4 specific to ${params.destination}]`
        ],
        packing: [
          `[Item 1 relevant to ${params.destination}]`,
          `[Item 2 relevant to ${params.destination}]`,
          `[Item 3 relevant to ${params.destination}]`,
          `[Item 4 relevant to ${params.destination}]`
        ]
      }
    }

    // Generate structured response from Gemini
    const aiResponse = await generateStructuredResponse(prompt, schema)
    console.log(`✅ Itinerary generated successfully for ${params.destination}`)

    return formatItineraryResponse(aiResponse, params)
  } catch (error) {
    console.error('Gemini API error:', error.message || error)
    // Fallback to enhanced mock data
    console.log('⚠️  Falling back to enhanced mock data due to API error')
    return generateEnhancedMockItinerary(params)
  }
}

function createItineraryPrompt(params) {
  const {
    destination,
    duration,
    budget,
    travelers,
    interests,
    travelStyle,
    startDate
  } = params

  const interestsText = interests && interests.length > 0 ? interests.join(', ') : 'General travel'
  
  return `You are an expert travel planner. Create a UNIQUE and DETAILED ${duration}-day travel itinerary specifically for ${destination}.

CRITICAL: This itinerary MUST be unique to ${destination}. Do NOT use generic activities. Research and include:
- Real, specific attractions and landmarks in ${destination}
- Actual restaurant names and local cuisine recommendations
- Unique cultural experiences only available in ${destination}
- Local customs and traditions specific to ${destination}
- Transportation methods relevant to ${destination}

Travel Details:
- Destination: ${destination} (THIS IS THE PRIMARY FOCUS - make everything specific to this place)
- Duration: ${duration} days
- Budget Level: ${budget}
- Number of Travelers: ${travelers}
- Travel Style: ${travelStyle || 'General'}
- Interests: ${interestsText}
- Start Date: ${startDate || 'Not specified'}

For each day, provide:
1. Specific activities with real locations in ${destination} (not generic "explore city")
2. Actual restaurant names serving local cuisine of ${destination}
3. Hotel/accommodation suggestions appropriate for ${budget} budget in ${destination}
4. Must-see attractions that are unique to ${destination}
5. Practical travel tips specific to visiting ${destination}
6. Packing essentials considering the climate and culture of ${destination}

IMPORTANT: Every activity, restaurant, and recommendation MUST be specific to ${destination}. Do not use placeholder text or generic suggestions.`
}

function formatItineraryResponse(aiResponse, params) {
  // Ensure we have the right structure
  const itinerary = aiResponse.itinerary || []
  const recommendations = aiResponse.recommendations || {
    mustSee: [],
    tips: [],
    packing: []
  }

  // Generate days if not enough provided
  const days = parseInt(params.duration) || 3
  const fullItinerary = []
  
  for (let i = 1; i <= days; i++) {
    if (itinerary[i - 1]) {
      fullItinerary.push({
        day: i,
        title: itinerary[i - 1].title || `Day ${i} in ${params.destination}`,
        activities: itinerary[i - 1].activities || [],
        meals: itinerary[i - 1].meals || {
          breakfast: 'Local café',
          lunch: 'Restaurant',
          dinner: 'Restaurant'
        },
        accommodation: itinerary[i - 1].accommodation || 'Hotel'
      })
    } else {
      // Fill in missing days
      fullItinerary.push({
        day: i,
        title: `Day ${i} in ${params.destination}`,
        activities: [
          `Morning: Explore ${params.destination}`,
          `Afternoon: Discover local attractions`,
          `Evening: Experience local culture`
        ],
        meals: {
          breakfast: 'Local café',
          lunch: 'Restaurant',
          dinner: 'Restaurant'
        },
        accommodation: i === 1 ? `${params.budget || 'Comfortable'} hotel` : 'Continue at hotel'
      })
    }
  }

  return {
    destination: params.destination,
    duration: params.duration.toString(),
    budget: params.budget,
    travelers: params.travelers,
    interests: params.interests,
    travelStyle: params.travelStyle,
    startDate: params.startDate,
    itinerary: fullItinerary,
    recommendations: {
      mustSee: recommendations.mustSee || [],
      tips: recommendations.tips || [],
      packing: recommendations.packing || []
    }
  }
}

function generateEnhancedMockItinerary(params) {
  const { destination, duration, budget, travelers, interests, travelStyle } = params
  const days = parseInt(duration) || 3
  
  // Enhanced mock data based on destination
  const destinationSpecificData = getDestinationData(destination)
  
  const itinerary = []
  for (let i = 1; i <= days; i++) {
    itinerary.push({
      day: i,
      title: `Day ${i} in ${destination}`,
      activities: [
        `Morning: ${destinationSpecificData.morningActivities[i % destinationSpecificData.morningActivities.length]}`,
        `Afternoon: ${destinationSpecificData.afternoonActivities[i % destinationSpecificData.afternoonActivities.length]}`,
        `Evening: ${destinationSpecificData.eveningActivities[i % destinationSpecificData.eveningActivities.length]}`
      ],
      meals: {
        breakfast: destinationSpecificData.restaurants.breakfast[i % destinationSpecificData.restaurants.breakfast.length],
        lunch: destinationSpecificData.restaurants.lunch[i % destinationSpecificData.restaurants.lunch.length],
        dinner: destinationSpecificData.restaurants.dinner[i % destinationSpecificData.restaurants.dinner.length]
      },
      accommodation: i === 1 ? `${budget || 'Comfortable'} hotel in ${destination}` : 'Continue at hotel'
    })
  }

  return {
    destination,
    duration: duration.toString(),
    budget: budget || 'Moderate',
    travelers: travelers || '1',
    interests: interests || [],
    travelStyle: travelStyle || '',
    startDate: '',
    itinerary,
    recommendations: {
      mustSee: destinationSpecificData.mustSee,
      tips: destinationSpecificData.tips,
      packing: destinationSpecificData.packing
    }
  }
}

function getDestinationData(destination) {
  const destLower = destination.toLowerCase()
  
  // India-specific data
  if (destLower.includes('india') || destLower.includes('delhi') || destLower.includes('mumbai') || destLower.includes('bangalore')) {
    return {
      morningActivities: [
        'Visit Red Fort and explore Old Delhi',
        'Explore local markets and bazaars',
        'Visit historical monuments and temples',
        'Take a heritage walk through the city',
        'Experience local culture and traditions'
      ],
      afternoonActivities: [
        'Enjoy authentic Indian cuisine at local restaurants',
        'Visit museums and art galleries',
        'Explore modern shopping districts',
        'Relax in beautiful parks and gardens',
        'Take a guided city tour'
      ],
      eveningActivities: [
        'Watch traditional cultural performances',
        'Enjoy street food and local delicacies',
        'Visit night markets and bazaars',
        'Experience local nightlife',
        'Attend cultural events or festivals'
      ],
      restaurants: {
        breakfast: [
          'Local South Indian breakfast joint',
          'Traditional North Indian breakfast café',
          'Popular local breakfast spot',
          'Heritage restaurant for breakfast'
        ],
        lunch: [
          'Authentic Indian restaurant',
          'Regional cuisine specialty restaurant',
          'Popular local eatery',
          'Traditional thali restaurant'
        ],
        dinner: [
          'Fine dining Indian restaurant',
          'Rooftop restaurant with city views',
          'Traditional heritage restaurant',
          'Local favorite dinner spot'
        ]
      },
      mustSee: [
        'Historical monuments and forts',
        'Local markets and bazaars',
        'Temples and religious sites',
        'Museums and cultural centers'
      ],
      tips: [
        'Bargain at local markets',
        'Try street food from reputable vendors',
        'Respect local customs and traditions',
        'Carry cash for small purchases',
        'Use local transportation for authentic experience'
      ],
      packing: [
        'Comfortable walking shoes',
        'Modest clothing for temple visits',
        'Sun protection (hat, sunscreen)',
        'Reusable water bottle',
        'Hand sanitizer'
      ]
    }
  }

  // Default data for other destinations
  return {
    morningActivities: [
      'Explore the city center and main attractions',
      'Visit historical landmarks and monuments',
      'Take a guided walking tour',
      'Experience local culture and traditions',
      'Visit museums and art galleries'
    ],
    afternoonActivities: [
      'Enjoy local cuisine at recommended restaurants',
      'Explore shopping districts and markets',
      'Relax in parks or gardens',
      'Visit cultural sites and attractions',
      'Take a scenic tour'
    ],
    eveningActivities: [
      'Experience local nightlife',
      'Enjoy dinner at a local restaurant',
      'Attend cultural performances',
      'Take a sunset walk',
      'Explore evening markets'
    ],
    restaurants: {
      breakfast: [
        'Local café or hotel breakfast',
        'Traditional breakfast spot',
        'Popular local breakfast place',
        'Heritage restaurant'
      ],
      lunch: [
        'Traditional restaurant',
        'Local favorite eatery',
        'Regional cuisine restaurant',
        'Popular lunch spot'
      ],
      dinner: [
        'Fine dining restaurant',
        'Local specialty restaurant',
        'Traditional dinner venue',
        'Rooftop restaurant'
      ]
    },
    mustSee: [
      'Main historical attractions',
      'Local markets and shopping areas',
      'Cultural and religious sites',
      'Scenic viewpoints'
    ],
    tips: [
      'Book accommodations in advance',
      'Learn basic local phrases',
      'Respect local customs',
      'Keep emergency contacts handy',
      'Use local transportation'
    ],
    packing: [
      'Weather-appropriate clothing',
      'Comfortable walking shoes',
      'Travel adapter',
      'Essential documents',
      'First aid kit'
    ]
  }
}
