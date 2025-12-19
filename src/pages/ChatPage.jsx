import { useState, useRef, useEffect } from 'react'

function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your AI travel assistant powered by Gemini. I can help you plan your trip, suggest destinations, create itineraries, and answer any travel-related questions. How can I assist you today?"
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setLoading(true)

    try {
      // Call backend API with Gemini
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      setMessages(prev => [...prev, data])
    } catch (error) {
      console.error('Error getting AI response:', error)
      // Fallback to local response
      const aiResponse = generateAIResponse(currentInput)
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
    } finally {
      setLoading(false)
    }
  }

  const generateAIResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase()
    
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return "Hello! I'm excited to help you plan your trip. What destination are you interested in?"
    }
    
    if (lowerInput.includes('budget') || lowerInput.includes('cost') || lowerInput.includes('price')) {
      return "I can help you plan a trip that fits your budget! What's your budget range? I can suggest destinations and activities that match your financial plan. For budget-friendly options, consider destinations in Southeast Asia, Eastern Europe, or Central America."
    }
    
    if (lowerInput.includes('recommend') || lowerInput.includes('suggest') || lowerInput.includes('where')) {
      return "Based on your interests, I'd recommend exploring destinations like:\n\n• For beaches: Bali, Maldives, or the Caribbean\n• For culture: Paris, Kyoto, or Rome\n• For adventure: New Zealand, Costa Rica, or Nepal\n• For food: Tokyo, Bangkok, or Barcelona\n\nWhat type of experience are you looking for?"
    }
    
    if (lowerInput.includes('itinerary') || lowerInput.includes('plan') || lowerInput.includes('schedule')) {
      return "I can help you create a detailed itinerary! To get started, I'll need:\n\n1. Your destination\n2. Number of days\n3. Your interests (beaches, culture, adventure, etc.)\n4. Your budget range\n5. Travel style (luxury, budget, backpacking)\n\nWould you like to create an itinerary now? You can also use the Itinerary page for a more detailed planning experience!"
    }
    
    if (lowerInput.includes('weather') || lowerInput.includes('climate')) {
      return "Weather is an important factor in travel planning! The best time to visit depends on your destination:\n\n• Europe: Spring (April-June) or Fall (September-October)\n• Southeast Asia: November-March (dry season)\n• Caribbean: December-April (dry season)\n• Japan: Spring (cherry blossoms) or Fall (autumn colors)\n\nWhich destination are you considering? I can provide more specific weather information!"
    }
    
    if (lowerInput.includes('visa') || lowerInput.includes('passport') || lowerInput.includes('document')) {
      return "Travel documents are crucial! Here's what you typically need:\n\n• Valid passport (usually 6 months validity remaining)\n• Visa (check requirements for your destination)\n• Travel insurance (highly recommended)\n• Vaccination certificates (if required)\n• Return flight tickets\n\nI recommend checking the official embassy website of your destination country for the most up-to-date requirements. Which country are you planning to visit?"
    }
    
    if (lowerInput.includes('safety') || lowerInput.includes('safe') || lowerInput.includes('security')) {
      return "Safety is a top priority! Here are some general travel safety tips:\n\n• Research your destination before traveling\n• Register with your embassy\n• Keep copies of important documents\n• Stay aware of your surroundings\n• Use reputable transportation and accommodation\n• Keep emergency contacts handy\n\nMost popular tourist destinations are generally safe, but it's always good to stay informed. Is there a specific destination you're concerned about?"
    }
    
    // Default response
    return `That's a great question! I'd be happy to help you with that. ${userInput.includes('?') ? 'Let me provide you with some helpful information.' : 'Could you tell me more about what you\'re looking for?'}\n\nI can assist you with:\n• Destination recommendations\n• Itinerary planning\n• Budget planning\n• Travel tips and advice\n• Answering travel-related questions\n\nWhat would you like to know more about?`
  }

  const quickQuestions = [
    "Best budget destinations?",
    "Create a 5-day itinerary",
    "Travel safety tips",
    "Visa requirements"
  ]

  const handleQuickQuestion = (question) => {
    setInput(question)
  }

  return (
    <div className="min-h-screen py-8 relative" style={{
      backgroundImage: `url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed'
    }}>
      {/* Overlay for opacity */}
      <div className="absolute inset-0 bg-white" style={{ opacity: 0.25 }}></div>
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 drop-shadow-lg">AI Travel Assistant</h1>
          <p className="text-gray-700 drop-shadow-md">Get instant help with your travel planning</p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden flex flex-col" style={{ height: 'calc(100vh - 250px)', minHeight: '600px' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center mb-2">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mr-2">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">AI Assistant</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <p className="text-sm text-gray-500 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSend} className="border-t border-gray-200 p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about travel..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ChatPage
