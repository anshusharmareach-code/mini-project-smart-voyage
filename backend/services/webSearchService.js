import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

// Web search using SerpAPI (free alternative to Google Custom Search)
// You can also use Google Custom Search API, Bing Search API, or DuckDuckGo
export async function searchWeb(query) {
  try {
    // Option 1: Use SerpAPI (requires API key)
    if (process.env.SERP_API_KEY) {
      return await searchWithSerpAPI(query)
    }

    // Option 2: Use DuckDuckGo (free, no API key needed)
    return await searchWithDuckDuckGo(query)
  } catch (error) {
    console.error('Web search error:', error)
    return {
      results: [],
      message: 'Web search temporarily unavailable'
    }
  }
}

async function searchWithSerpAPI(query) {
  try {
    const response = await axios.get('https://serpapi.com/search.json', {
      params: {
        engine: 'google',
        q: query,
        api_key: process.env.SERP_API_KEY
      }
    })

    const results = response.data.organic_results?.slice(0, 5).map(result => ({
      title: result.title,
      snippet: result.snippet,
      link: result.link
    })) || []

    return {
      results,
      source: 'SerpAPI'
    }
  } catch (error) {
    console.error('SerpAPI error:', error)
    throw error
  }
}

async function searchWithDuckDuckGo(query) {
  try {
    // DuckDuckGo Instant Answer API (free, no key needed)
    const response = await axios.get('https://api.duckduckgo.com/', {
      params: {
        q: query,
        format: 'json',
        no_html: '1',
        skip_disambig: '1'
      }
    })

    const results = []
    
    if (response.data.AbstractText) {
      results.push({
        title: response.data.Heading || query,
        snippet: response.data.AbstractText,
        link: response.data.AbstractURL || ''
      })
    }

    // Add related topics
    if (response.data.RelatedTopics) {
      response.data.RelatedTopics.slice(0, 4).forEach(topic => {
        if (topic.Text) {
          results.push({
            title: topic.Text.split(' - ')[0],
            snippet: topic.Text,
            link: topic.FirstURL || ''
          })
        }
      })
    }

    return {
      results: results.slice(0, 5),
      source: 'DuckDuckGo'
    }
  } catch (error) {
    console.error('DuckDuckGo search error:', error)
    // Return mock results as fallback
    return {
      results: [
        {
          title: `${query} - Travel Information`,
          snippet: `Discover amazing things to do in ${query}. Find the best attractions, restaurants, and activities.`,
          link: `https://www.google.com/search?q=${encodeURIComponent(query)}`
        }
      ],
      source: 'Fallback'
    }
  }
}

// Alternative: Google Custom Search API
export async function searchWithGoogle(query) {
  if (!process.env.GOOGLE_SEARCH_API_KEY || !process.env.GOOGLE_SEARCH_ENGINE_ID) {
    throw new Error('Google Search API credentials not configured')
  }

  try {
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
      params: {
        key: process.env.GOOGLE_SEARCH_API_KEY,
        cx: process.env.GOOGLE_SEARCH_ENGINE_ID,
        q: query
      }
    })

    const results = response.data.items?.slice(0, 5).map(item => ({
      title: item.title,
      snippet: item.snippet,
      link: item.link
    })) || []

    return {
      results,
      source: 'Google Custom Search'
    }
  } catch (error) {
    console.error('Google Search error:', error)
    throw error
  }
}

