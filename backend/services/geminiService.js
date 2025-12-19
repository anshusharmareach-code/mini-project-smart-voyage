import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'

dotenv.config()

let genAI = null

// Initialize Gemini AI
export function initializeGemini(apiKey) {
  if (apiKey && apiKey !== 'your_gemini_api_key_here') {
    genAI = new GoogleGenerativeAI(apiKey)
    return true
  }
  return false
}

// Get Gemini model
export function getGeminiModel(modelName = 'gemini-2.5-flash') {
  if (!genAI) {
    // Try to initialize from environment
    const apiKey = process.env.GEMINI_API_KEY
    if (apiKey && apiKey !== 'your_gemini_api_key_here' && apiKey.trim() !== '') {
      genAI = new GoogleGenerativeAI(apiKey)
      console.log('✅ Gemini AI initialized successfully')
    } else {
      throw new Error('Gemini API key not configured. Please set GEMINI_API_KEY in backend/.env file')
    }
  }
  // Try to get the model, if it fails, try alternative models
  try {
    return genAI.getGenerativeModel({ model: modelName })
  } catch (error) {
    console.error(`❌ Model ${modelName} not available, trying alternatives...`)
    // Try alternative model names (tested and working models)
    const alternatives = ['gemini-flash-latest', 'gemini-pro-latest', 'gemini-2.5-pro', 'gemini-2.0-flash']
    for (const altModel of alternatives) {
      try {
        console.log(`Trying model: ${altModel}`)
        return genAI.getGenerativeModel({ model: altModel })
      } catch (altError) {
        continue
      }
    }
    throw new Error(`No available Gemini models found. Tried: ${modelName}, ${alternatives.join(', ')}`)
  }
}

// Generate text with Gemini
export async function generateText(prompt, options = {}) {
  try {
    const model = getGeminiModel(options.model || 'gemini-2.5-flash')
    console.log(`📤 Sending prompt to Gemini (${prompt.length} characters)`)
    
    // Generate content with the prompt directly
    const result = await model.generateContent(prompt)
    const response = await result.response
    
    // Check if response was blocked
    if (response.promptFeedback?.blockReason) {
      console.error('❌ Response blocked:', response.promptFeedback.blockReason)
      throw new Error(`Content was blocked: ${response.promptFeedback.blockReason}`)
    }
    
    const text = response.text()
    console.log(`📥 Received response from Gemini (${text.length} characters)`)
    return text
  } catch (error) {
    console.error('❌ Gemini generateText error:', error.message || error)
    console.error('Error type:', error.constructor.name)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      status: error.status,
      statusCode: error.statusCode,
      response: error.response?.data || error.response,
      cause: error.cause
    })
    
    // Check for API key errors
    if (error.message?.includes('API_KEY_INVALID') || 
        error.message?.includes('API key') || 
        error.status === 401 || 
        error.statusCode === 401 ||
        error.code === 'UNAUTHENTICATED') {
      throw new Error('API_KEY_ERROR: Invalid or missing Gemini API key')
    }
    
    // Check for quota/rate limit errors
    if (error.message?.includes('429') || 
        error.message?.includes('quota') || 
        error.message?.includes('rate limit') ||
        error.status === 429 ||
        error.statusCode === 429) {
      throw new Error('RATE_LIMIT_ERROR: Too many requests')
    }
    
    // Check for safety/blocking errors
    if (error.message?.includes('safety') || 
        error.message?.includes('blocked') || 
        error.message?.includes('SAFETY') || 
        error.message?.includes('BLOCK') ||
        error.message?.includes('BLOCKED')) {
      throw new Error('SAFETY_BLOCKED: Content was blocked by safety filters')
    }
    
    // Check for network errors
    if (error.code === 'ECONNREFUSED' || 
        error.code === 'ETIMEDOUT' || 
        error.code === 'ENOTFOUND' ||
        error.message?.includes('ECONNREFUSED') ||
        error.message?.includes('ETIMEDOUT') ||
        error.message?.includes('network') ||
        error.message?.includes('fetch failed')) {
      throw new Error('NETWORK_ERROR: Connection to Gemini API failed')
    }
    
    // Re-throw with original error for other cases
    throw error
  }
}

// Generate structured JSON response
export async function generateStructuredResponse(prompt, schema, options = {}) {
  try {
    const model = getGeminiModel(options.model || 'gemini-2.5-flash')
    
    // Enhanced prompt with JSON format instruction
    const enhancedPrompt = `${prompt}

CRITICAL INSTRUCTIONS:
1. Respond with ONLY valid JSON - no markdown, no code blocks, no explanations
2. Fill in ALL placeholders with REAL, SPECIFIC information
3. Make every detail unique and specific to the destination mentioned
4. Use actual restaurant names, attraction names, and hotel names
5. Return pure JSON that matches this structure:
${JSON.stringify(schema, null, 2)}

Remember: Replace ALL placeholder text like [specific...] with real, actual information.`

    const result = await model.generateContent(enhancedPrompt)
    const response = await result.response
    let text = response.text()
    
    // Clean up response - remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    
    // Try to parse JSON
    try {
      return JSON.parse(text)
    } catch (parseError) {
      // If parsing fails, try to extract JSON from text
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
      throw new Error('Failed to parse JSON response')
    }
  } catch (error) {
    console.error('Gemini structured response error:', error)
    throw error
  }
}

// Chat with Gemini (for conversational AI)
export async function chatWithGemini(messages, options = {}) {
  try {
    const model = getGeminiModel(options.model || 'gemini-2.5-flash')
    
    // If only one message, use simple generateContent
    if (messages.length === 1) {
      console.log(`📤 Sending single message to Gemini`)
      try {
        const result = await model.generateContent(messages[0].content)
        const response = await result.response
        const text = response.text()
        console.log(`📥 Received response (${text.length} characters)`)
        return text
      } catch (error) {
        console.error('❌ Error in single message generation:', error.message)
        throw error
      }
    }
    
    // Build conversation history for multi-turn conversations
    const history = []
    for (let i = 0; i < messages.length - 1; i++) {
      const msg = messages[i]
      if (msg.role === 'user') {
        history.push({
          role: 'user',
          parts: [{ text: msg.content }]
        })
      } else if (msg.role === 'model' || msg.role === 'assistant') {
        history.push({
          role: 'model',
          parts: [{ text: msg.content }]
        })
      }
    }
    
    console.log(`📤 Starting chat with ${history.length} messages in history`)
    
    // Start chat with history
    const chat = model.startChat({
      history: history
    })
    
    // Send the last message
    const lastMessage = messages[messages.length - 1]
    if (lastMessage.role !== 'user') {
      throw new Error('Last message must be from user')
    }
    
    console.log(`📤 Sending user message: "${lastMessage.content.substring(0, 100)}${lastMessage.content.length > 100 ? '...' : ''}"`)
    const result = await chat.sendMessage(lastMessage.content)
    const response = await result.response
    const text = response.text()
    console.log(`📥 Received chat response (${text.length} characters)`)
    return text
  } catch (error) {
    console.error('❌ Gemini chatWithGemini error:', error.message || error)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      status: error.status
    })
    throw error
  }
}

