// Unsplash API service for beautiful travel images
// Get your free API key from: https://unsplash.com/developers

const UNSPLASH_ACCESS_KEY = 'demo_key_replace_with_your_own' // Replace with your API key
const UNSPLASH_BASE_URL = 'https://api.unsplash.com'

// Enhanced queries for better travel images
const getTravelQuery = (destination, country) => {
  const queries = [
    `${destination} ${country} travel destination`,
    `${destination} ${country} tourism`,
    `${destination} ${country} landmarks`,
    `${destination} ${country} cityscape`,
    `${destination} ${country} architecture`
  ]
  return queries[Math.floor(Math.random() * queries.length)]
}

export async function getDestinationImage(destination, country = '') {
  try {
    // For demo purposes, return attractive placeholder if API key is not set
    if (UNSPLASH_ACCESS_KEY === 'demo_key_replace_with_your_own') {
      return getAttractivePlaceholderImage(destination, country)
    }

    const query = getTravelQuery(destination, country)
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=5&orientation=landscape&order_by=popular`,
      {
        headers: {
          'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`
        }
      }
    )
    
    if (!response.ok) {
      throw new Error('Image not available')
    }
    
    const data = await response.json()
    if (data.results && data.results.length > 0) {
      // Pick a random image from top results for variety
      const randomIndex = Math.floor(Math.random() * Math.min(data.results.length, 3))
      const selectedImage = data.results[randomIndex]
      return {
        url: selectedImage.urls.regular,
        thumb: selectedImage.urls.thumb,
        alt: selectedImage.alt_description || `${destination} travel destination`
      }
    }
    
    return getAttractivePlaceholderImage(destination, country)
  } catch (error) {
    console.error('Error fetching image:', error)
    return getAttractivePlaceholderImage(destination, country)
  }
}

export async function getTravelImages(query, count = 5) {
  try {
    if (UNSPLASH_ACCESS_KEY === 'demo_key_replace_with_your_own') {
      return getAttractivePlaceholderImages(count)
    }

    // Enhanced queries for hero images
    const enhancedQueries = [
      `${query} adventure travel`,
      `${query} beautiful destination`,
      `${query} vacation`,
      `${query} explore`,
      `${query} wanderlust`
    ]
    
    const randomQuery = enhancedQueries[Math.floor(Math.random() * enhancedQueries.length)]
    
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(randomQuery)}&per_page=${count}&orientation=landscape&order_by=popular`,
      {
        headers: {
          'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`
        }
      }
    )
    
    if (!response.ok) {
      throw new Error('Images not available')
    }
    
    const data = await response.json()
    return data.results.map(result => ({
      url: result.urls.regular,
      thumb: result.urls.thumb,
      alt: result.alt_description || query
    }))
  } catch (error) {
    console.error('Error fetching images:', error)
    return getAttractivePlaceholderImages(count)
  }
}

// Attractive travel images from Unsplash (direct links)
function getAttractivePlaceholderImage(destination, country) {
  // Diverse, attractive travel images - not blue-themed
  const destinationImages = {
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
    'Tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
    'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop',
    'Dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop',
    'Barcelona': 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=600&fit=crop',
    'London': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop',
    'Rome': 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&h=600&fit=crop',
    'Sydney': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    'Cairo': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&h=600&fit=crop'
  }
  
  // Use specific image if available, otherwise use random attractive travel image
  const imageUrl = destinationImages[destination] || getRandomTravelImage()
  
  return {
    url: imageUrl,
    thumb: imageUrl.replace('w=800&h=600', 'w=400&h=300'),
    alt: `${destination} ${country} travel destination`
  }
}

function getRandomTravelImage() {
  // Diverse, attractive travel images - beaches, mountains, cities, nature
  const travelImages = [
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop', // Beach
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', // Mountain
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop', // Tropical
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop', // Beach sunset
    'https://images.unsplash.com/photo-1512343879784-a960bf40e4f2?w=800&h=600&fit=crop', // Adventure
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop', // Nature
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop', // Landscape
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop', // Mountains
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop', // Camping
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', // Scenic
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop', // Lake
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop', // Valley
    'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&h=600&fit=crop', // Cityscape
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop', // European city
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', // Tropical paradise
  ]
  
  return travelImages[Math.floor(Math.random() * travelImages.length)]
}

function getAttractivePlaceholderImages(count) {
  // Diverse, attractive travel images - varied colors and themes
  const images = [
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop', // Beach paradise
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', // Mountain vista
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop', // Tropical island
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop', // Beach sunset
    'https://images.unsplash.com/photo-1512343879784-a960bf40e4f2?w=800&h=600&fit=crop', // Adventure travel
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop', // Forest nature
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop', // Mountain landscape
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop', // Scenic mountains
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop', // Outdoor adventure
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop', // Lake view
    'https://images.unsplash.com/photo-1511497584788-876760111969?w=800&h=600&fit=crop', // Urban cityscape
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop', // European architecture
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', // Tropical beach
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop', // City lights
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop', // Modern architecture
    'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=600&fit=crop', // Historic city
  ]
  
  // Return diverse images, not just the first few
  const selectedImages = []
  const usedIndices = new Set()
  
  for (let i = 0; i < count && i < images.length; i++) {
    let index
    do {
      index = Math.floor(Math.random() * images.length)
    } while (usedIndices.has(index) && usedIndices.size < images.length)
    
    usedIndices.add(index)
    selectedImages.push(images[index])
  }
  
  return selectedImages.map((url, index) => ({
    url,
    thumb: url.replace('w=800&h=600', 'w=400&h=300'),
    alt: `Travel destination ${index + 1}`
  }))
}
