# TravelAI - AI-Powered Travel Planner

A professional, modern travel planning website built with React and Tailwind CSS. Discover destinations, create personalized itineraries, and get AI-powered travel assistance.

## ✨ Features

### 🏠 Beautiful Homepage
- Stunning hero section with gradient backgrounds
- Feature highlights
- Popular destinations showcase
- Call-to-action sections

### 🌍 Explore Destinations
- **Real API Integration**: Uses REST Countries API for real destination data
- **Advanced Filters**: Search by region, budget, interests, and keywords
- **Responsive Grid Layout**: Beautiful card-based destination display
- **Real-time Filtering**: Instant results as you adjust filters

### 📅 Itinerary Builder
- **AI-Powered Planning**: Generate personalized day-by-day itineraries
- **Custom Preferences**: Set destination, duration, budget, interests, and travel style
- **Detailed Plans**: Includes activities, meals, accommodations, and recommendations
- **Multiple Views**: Itinerary, recommendations, and tips tabs

### 💬 AI Travel Chat
- **Interactive Assistant**: Chat with AI for instant travel help
- **Quick Questions**: Pre-set questions for common queries
- **Smart Responses**: Context-aware answers about destinations, budgets, visas, safety, and more
- **Beautiful UI**: Modern chat interface with smooth animations

### 🎨 Professional Design
- **Modern UI/UX**: Clean, intuitive interface with smooth transitions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Gradient Backgrounds**: Beautiful color schemes throughout
- **Navigation Bar**: Easy access to all pages
- **Footer**: Complete site information and links

## 🛠 Tech Stack

- **React 19** - Modern React with hooks
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **REST Countries API** - Real destination data
- **JavaScript (ES6+)** - Modern JavaScript features

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- **Gemini API Key** (optional, for AI-powered itineraries and chat)
- **Firebase Config** (optional, for user authentication)

### Installation

#### Frontend Setup

1. Navigate to the project directory:
```bash
cd mini-project-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

#### Backend Setup (for AI Itineraries)

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Gemini API key to `.env` (optional):
```env
GEMINI_API_KEY=your_key_here
```

**Note:** You can also add the API key directly in the frontend (recommended). See `QUICK_SETUP.md` for details.

5. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

**Note**: 
- The frontend works without the backend (uses mock data)
- For real AI-generated itineraries, you need the backend running
- You can add Gemini API key in the frontend (recommended) or backend `.env` file

See `QUICK_SETUP.md` for a simple guide on what API keys you need.
See `BACKEND_SETUP.md` for detailed backend setup instructions.

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with routing
│   ├── Footer.jsx           # Site footer
│   ├── TravelForm.jsx       # Itinerary creation form
│   └── TravelResults.jsx   # Display generated travel plan
├── pages/
│   ├── HomePage.jsx        # Beautiful homepage
│   ├── ExplorePage.jsx     # Destination explorer with filters
│   ├── ItineraryPage.jsx   # Itinerary builder page
│   └── ChatPage.jsx        # AI chat assistant
├── App.jsx                 # Main app with routing
├── main.jsx                # React entry point
└── index.css               # Global styles with Tailwind
```

## 🎯 Usage

### Homepage
- Browse features and popular destinations
- Quick links to explore, create itineraries, or chat with AI

### Explore Page
1. **Search**: Type destination names in the search box
2. **Filter**: Use dropdowns to filter by region, budget, or interest
3. **Browse**: View destination cards with flags, regions, and details
4. **Clear Filters**: Reset all filters to see all destinations

### Itinerary Builder
1. Fill out the travel form with your preferences:
   - Destination (required)
   - Duration in days (required)
   - Budget range
   - Number of travelers
   - Start date
   - Travel style
   - Interests (select multiple)
2. Click "Generate AI Travel Plan" to create your itinerary
3. View your plan with:
   - Day-by-day itinerary with activities
   - Meal recommendations (breakfast, lunch, dinner)
   - Accommodation suggestions
   - Must-see attractions
   - Travel tips
   - Packing essentials
4. Switch between tabs to see different aspects of your plan
5. Click "Plan New Trip" to start over

### AI Chat
1. Type your travel questions in the chat input
2. Get instant AI-powered responses
3. Use quick question buttons for common queries
4. Ask about:
   - Destination recommendations
   - Budget planning
   - Itinerary creation
   - Travel safety
   - Visa requirements
   - Weather information
   - And more!

## 🔌 API Integration

### Current APIs

#### Frontend APIs
- **REST Countries API**: Fetches real country and destination data
  - Endpoint: `https://restcountries.com/v3.1/all`
- **OpenWeatherMap**: Weather information for destinations
- **Unsplash**: Beautiful travel images
- **OpenStreetMap**: Free map tiles via Leaflet

#### Backend APIs (Optional)
- **OpenAI API**: AI-powered itinerary generation
  - Generates realistic, detailed travel plans
  - Creates destination-specific recommendations
  - Requires API key (see Backend Setup)
- **Web Search APIs**: Real-time destination information
  - SerpAPI or Google Custom Search (optional)
  - DuckDuckGo (free fallback)

### Backend API Endpoints

The backend provides two main endpoints:

1. **POST `/api/generate-itinerary`**
   - Generates AI-powered travel itineraries
   - Uses OpenAI GPT for realistic plans
   - Falls back to enhanced mock data if API unavailable

2. **POST `/api/search-destination`**
   - Searches web for destination information
   - Returns real-time travel data

See `backend/README.md` for detailed API documentation.

#### For AI Chat
Update `ChatPage.jsx` to integrate with OpenAI, Anthropic, or other AI services:

```javascript
const response = await fetch('YOUR_CHAT_API_ENDPOINT', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: [...messages, userMessage] })
})
```

#### Suggested APIs to Integrate
- **Amadeus API**: Flight and hotel data
- **OpenWeatherMap**: Weather forecasts
- **Google Places API**: Attractions and restaurants
- **OpenAI/Anthropic**: Enhanced AI responses
- **Currency API**: Real-time exchange rates

## 🎨 Customization

### Styling
The app uses Tailwind CSS for styling. Customize:
- Colors: Update gradient classes (from-blue-500, to-purple-600, etc.)
- Spacing: Modify padding and margin classes
- Typography: Change font sizes and weights
- Animations: Adjust transition and transform classes

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add a route in `App.jsx`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```
3. Add a link in `Navbar.jsx`

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Single-column layouts with optimized spacing

## 🐛 Troubleshooting

### API Errors
If the REST Countries API fails, the app falls back to mock data automatically.

### Build Issues
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Open issues for bugs or feature requests
- Submit pull requests
- Suggest improvements

## 🙏 Acknowledgments

- REST Countries API for destination data
- Tailwind CSS for the styling framework
- React Router for routing functionality
