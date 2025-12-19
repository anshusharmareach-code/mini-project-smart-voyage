import { useState, useEffect } from 'react'

const API_KEY_STORAGE = 'gemini_api_key'

export function useApiKey() {
  const [apiKey, setApiKeyState] = useState(null)

  useEffect(() => {
    // Load API key from localStorage
    const stored = localStorage.getItem(API_KEY_STORAGE)
    if (stored) {
      setApiKeyState(stored)
    }
  }, [])

  const setApiKey = (key) => {
    if (key) {
      localStorage.setItem(API_KEY_STORAGE, key)
      setApiKeyState(key)
    } else {
      localStorage.removeItem(API_KEY_STORAGE)
      setApiKeyState(null)
    }
  }

  const clearApiKey = () => {
    localStorage.removeItem(API_KEY_STORAGE)
    setApiKeyState(null)
  }

  return { apiKey, setApiKey, clearApiKey }
}

