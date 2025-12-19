import { chatWithGemini, initializeGemini, generateText } from './geminiService.js'
import dotenv from 'dotenv'

dotenv.config()

// Chat with Gemini AI
export async function chatWithAI(messages) {
  // If Gemini is not available, use fallback responses
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here' || process.env.GEMINI_API_KEY.trim() === '') {
    console.log('⚠️  Gemini API key not configured, using fallback responses')
    return generateFallbackResponse(messages[messages.length - 1]?.content || '')
  }

  try {
    // Filter out the initial greeting message if it exists (it's just a welcome message)
    const userMessages = messages.filter(m => m.role === 'user')
    const assistantMessages = messages.filter(m => m.role === 'assistant' || m.role === 'model')
    
    // Get the last user message - this is what we need to answer
    const lastUserMessage = userMessages[userMessages.length - 1]
    const userQuery = lastUserMessage?.content || ''
    
    if (!userQuery || userQuery.trim() === '') {
      return "I'm here to help! Please ask me a travel-related question."
    }
    
    console.log(`💬 User question: "${userQuery}"`)
    console.log(`📊 Conversation: ${userMessages.length} user messages, ${assistantMessages.length} assistant messages`)
    
    // If this is the first real user question (only 1 user message), use simple generateContent
    if (userMessages.length === 1) {
      const prompt = `You are a helpful and knowledgeable travel assistant. Answer the user's question directly, specifically, and helpfully.

User's Question: ${userQuery}

Provide a detailed, accurate answer to the question above. Be specific and helpful.`
      
      console.log(`📤 Using generateContent for first question`)
      const response = await generateText(prompt)
      console.log(`✅ Chat response generated (${response.length} characters)`)
      return response
    }
    
    // For multi-turn conversations, use chat with history
    // Build conversation history excluding the initial greeting
    const geminiMessages = []
    
    // Start from the first user message (skip initial greeting if it's just a welcome)
    let startIndex = 0
    if (messages.length > 0 && messages[0].role === 'assistant') {
      // Skip the initial greeting, start from first user message
      startIndex = 1
    }
    
    // Add conversation history
    for (let i = startIndex; i < messages.length - 1; i++) {
      const msg = messages[i]
      if (msg.role === 'user') {
        geminiMessages.push({
          role: 'user',
          content: msg.content
        })
      } else if (msg.role === 'assistant' || msg.role === 'model') {
        geminiMessages.push({
          role: 'model',
          content: msg.content
        })
      }
    }
    
    // Add the current user question
    geminiMessages.push({
      role: 'user',
      content: userQuery
    })

    console.log(`📤 Using chatWithGemini with ${geminiMessages.length} messages`)
    const response = await chatWithGemini(geminiMessages)
    console.log(`✅ Chat response generated (${response.length} characters)`)
    return response
  } catch (error) {
    console.error('❌ Gemini chat error:', error.message || error)
    console.error('Error stack:', error.stack)
    console.error('Full error object:', JSON.stringify(error, Object.getOwnPropertyNames(error)))
    
    // Try to provide a helpful error message
    const errorMsg = (error.message || 'Unknown error')
    const errorMsgLower = errorMsg.toLowerCase()
    
    console.log('🔍 Analyzing error:', errorMsg)
    
    // Check for specific error types from geminiService
    if (errorMsg.includes('API_KEY_ERROR') || errorMsg.includes('API key') || errorMsgLower.includes('invalid') || errorMsgLower.includes('unauthorized')) {
      console.log('❌ API Key Error detected')
      return "I'm having trouble connecting to the AI service. Please check that your Gemini API key is correctly configured in the backend .env file. Make sure the key is valid and has not expired."
    }
    
    // If it's a rate limit error
    if (errorMsg.includes('RATE_LIMIT_ERROR') || errorMsgLower.includes('429') || errorMsgLower.includes('rate limit') || errorMsgLower.includes('quota')) {
      console.log('❌ Rate Limit Error detected')
      return "I'm receiving too many requests right now. Please try again in a moment."
    }
    
    // If it's a safety/content blocking error
    if (errorMsg.includes('SAFETY_BLOCKED') || errorMsgLower.includes('safety') || errorMsgLower.includes('blocked') || errorMsgLower.includes('content policy')) {
      console.log('❌ Safety Block Error detected')
      return "I apologize, but I couldn't process that request due to content filtering. Please try rephrasing your question."
    }
    
    // For network/timeout errors
    if (errorMsg.includes('NETWORK_ERROR') || errorMsgLower.includes('econnrefused') || errorMsgLower.includes('etimedout') || errorMsgLower.includes('enotfound') || errorMsgLower.includes('timeout') || errorMsgLower.includes('network') || errorMsgLower.includes('fetch failed')) {
      console.log('❌ Network Error detected')
      return "I'm having trouble connecting to the AI service. This could be due to:\n\n1. Internet connection issues\n2. Gemini API service being temporarily unavailable\n3. Firewall or network restrictions\n\nPlease check your internet connection and try again. If the problem persists, the Gemini API service might be experiencing issues."
    }
    
    // Log the actual error for debugging
    console.error('Unhandled error type. Error message:', errorMsg)
    
    // For other errors, try to provide a fallback response based on the question
    const lastUserMessage = messages.filter(m => m.role === 'user').pop()
    const userQuery = lastUserMessage?.content || ''
    
    // Provide a helpful fallback response
    return generateFallbackResponse(userQuery)
  }
}

function generateFallbackResponse(userInput) {
  const lowerInput = userInput.toLowerCase()
  
  if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
    return "Hello! I'm your AI travel assistant. The Gemini API key needs to be configured in the backend .env file for real-time AI responses. How can I help you plan your trip?"
  }
  
  if (lowerInput.includes('safety') || lowerInput.includes('safe') || lowerInput.includes('security')) {
    return `Here are some essential travel safety tips:

1. **Research Your Destination**: Learn about local customs, laws, and potential risks before you travel.

2. **Keep Copies of Important Documents**: Make digital and physical copies of your passport, visa, travel insurance, and itinerary. Store them separately from originals.

3. **Stay Connected**: Share your itinerary with family or friends and check in regularly. Register with your embassy if traveling abroad.

4. **Be Aware of Your Surroundings**: Stay alert, especially in crowded areas. Avoid displaying expensive items or large amounts of cash.

5. **Use Reputable Transportation**: Stick to licensed taxis, official ride-sharing services, or public transportation.

6. **Stay Healthy**: Get necessary vaccinations, carry a basic first-aid kit, and know the location of the nearest hospital or clinic.

7. **Protect Your Belongings**: Use hotel safes for valuables, keep bags close, and be cautious with your phone and wallet.

8. **Trust Your Instincts**: If something feels wrong, trust your gut and remove yourself from the situation.

9. **Know Emergency Contacts**: Save local emergency numbers and your embassy's contact information.

10. **Stay Informed**: Monitor local news and weather conditions during your trip.

Remember: Most destinations are safe for travelers, but being prepared and aware goes a long way in ensuring a smooth trip!`
  }
  
  if (lowerInput.includes('budget') || lowerInput.includes('cost') || lowerInput.includes('price')) {
    return "I can help you plan a trip that fits your budget! What's your budget range? For real-time AI recommendations, please configure the Gemini API key in the backend."
  }
  
  if (lowerInput.includes('recommend') || lowerInput.includes('suggest') || lowerInput.includes('where')) {
    return "I'd recommend exploring destinations like Paris, Tokyo, Bali, or New York. For personalized AI recommendations, please configure the Gemini API key in the backend .env file."
  }
  
  if (lowerInput.includes('itinerary') || lowerInput.includes('plan') || lowerInput.includes('schedule')) {
    return "I can help you create a detailed itinerary! For AI-powered planning, please configure the Gemini API key in the backend. You can also use the Itinerary page to create plans."
  }
  
  // Default response
  return `I'd be happy to help you with that! For real-time AI-powered responses, please configure the GEMINI_API_KEY in the backend/.env file. You can get a free API key from Google AI Studio.`
}

