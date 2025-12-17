# Indian Weather Forecast Website

A responsive weather forecast website that allows users to select Indian states and get current weather information including temperature and basic climate features.

## Features

- **State Selection**: Dropdown menu with all 28 states and 8 union territories of India
- **Real-time Weather Data**: Current weather conditions using WeatherAPI
- **Comprehensive Weather Information**:
  - Temperature (°C)
  - Feels like temperature
  - Weather condition with icon
  - Humidity percentage
  - Atmospheric pressure
  - Wind speed and direction
  - Visibility distance
  - UV Index
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **User-friendly Interface**: Clean, modern design with smooth animations
- **Error Handling**: Graceful error messages for API failures
- **Loading States**: Visual feedback during data fetching

## API Integration

- Uses WeatherAPI (weatherapi.com)
- API Key: 0570702e546741bdab6133052251712
- Endpoint: Current weather data by coordinates
- Includes air quality data (AQI)

## Files Structure

```
weather/
├── index.html      # Main HTML structure
├── style.css       # CSS styling and responsive design
├── script.js       # JavaScript functionality and API calls
└── README.md       # This documentation file
```

## How to Use

1. Open `index.html` in any modern web browser
2. Select an Indian state from the dropdown menu
3. Click "Get Weather" button
4. View the current weather information for the selected state

## Technical Details

### HTML Features
- Semantic HTML structure
- Accessibility-friendly form elements
- All 28 Indian states + 8 union territories

### CSS Features
- Modern gradient background
- Card-based layout
- Responsive grid system
- Smooth animations and transitions
- Mobile-first responsive design

### JavaScript Features
- Asynchronous API calls using fetch()
- Coordinate-based weather lookup for each state
- Error handling and user feedback
- Loading states and animations
- Keyboard support (Enter key)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Note

The website uses the provided API key for weather data. Make sure you have internet connection for real-time weather updates.

## Future Enhancements

- Add 5-day weather forecast
- Include sunrise/sunset times
- Add weather maps
- Implement location-based auto-detection
- Add favorite states feature
