// Weather API configuration
const API_KEY = '0570702e546741bdab6133052251712';
const BASE_URL = 'https://api.weatherapi.com/v1';

// Indian states with their approximate coordinates (latitude, longitude)
const STATE_COORDINATES = {
    'Andhra Pradesh': { lat: 15.9129, lon: 79.7400 },
    'Arunachal Pradesh': { lat: 28.2180, lon: 94.7278 },
    'Assam': { lat: 26.2006, lon: 92.9376 },
    'Bihar': { lat: 25.0961, lon: 85.3131 },
    'Chhattisgarh': { lat: 21.2787, lon: 81.8661 },
    'Goa': { lat: 15.2993, lon: 74.1240 },
    'Gujarat': { lat: 22.2587, lon: 71.1924 },
    'Haryana': { lat: 29.0588, lon: 76.0856 },
    'Himachal Pradesh': { lat: 31.1048, lon: 77.1734 },
    'Jharkhand': { lat: 23.6102, lon: 85.2799 },
    'Karnataka': { lat: 15.3173, lon: 75.7139 },
    'Kerala': { lat: 10.8505, lon: 76.2711 },
    'Madhya Pradesh': { lat: 22.9734, lon: 78.6569 },
    'Maharashtra': { lat: 19.7515, lon: 75.7139 },
    'Manipur': { lat: 24.6637, lon: 93.9063 },
    'Meghalaya': { lat: 25.4670, lon: 91.3662 },
    'Mizoram': { lat: 23.1645, lon: 92.9376 },
    'Nagaland': { lat: 26.1584, lon: 94.5624 },
    'Odisha': { lat: 20.9517, lon: 85.0985 },
    'Punjab': { lat: 31.1471, lon: 75.3412 },
    'Rajasthan': { lat: 27.0238, lon: 74.2179 },
    'Sikkim': { lat: 27.5330, lon: 88.5122 },
    'Tamil Nadu': { lat: 11.1271, lon: 78.6569 },
    'Telangana': { lat: 18.1124, lon: 79.0193 },
    'Tripura': { lat: 23.9408, lon: 91.9882 },
    'Uttar Pradesh': { lat: 26.8467, lon: 80.9462 },
    'Uttarakhand': { lat: 30.0668, lon: 79.0193 },
    'West Bengal': { lat: 22.9868, lon: 87.8550 },
    'Delhi': { lat: 28.7041, lon: 77.1025 },
    'Jammu and Kashmir': { lat: 34.0837, lon: 74.7973 },
    'Ladakh': { lat: 34.1526, lon: 77.5771 },
    'Puducherry': { lat: 11.9416, lon: 79.8083 },
    'Chandigarh': { lat: 30.7333, lon: 76.7794 },
    'Andaman and Nicobar Islands': { lat: 11.7401, lon: 92.6586 },
    'Dadra and Nagar Haveli and Daman and Diu': { lat: 20.1809, lon: 73.0169 },
    'Lakshadweep': { lat: 10.5667, lon: 72.6417 }
};

// DOM elements
const stateSelect = document.getElementById('stateSelect');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherResult = document.getElementById('weatherResult');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');

// Weather data elements
const locationName = document.getElementById('locationName');
const currentDate = document.getElementById('currentDate');
const temperature = document.getElementById('temperature');
const weatherIcon = document.getElementById('weatherIcon');
const weatherDescription = document.getElementById('weatherDescription');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const pressure = document.getElementById('pressure');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');
const uvIndex = document.getElementById('uvIndex');

// Event listeners
getWeatherBtn.addEventListener('click', getWeatherData);
stateSelect.addEventListener('change', function() {
    if (this.value) {
        getWeatherBtn.disabled = false;
        getWeatherBtn.style.opacity = '1';
    } else {
        getWeatherBtn.disabled = true;
        getWeatherBtn.style.opacity = '0.6';
    }
});

// Initialize
getWeatherBtn.disabled = true;
getWeatherBtn.style.opacity = '0.6';

async function getWeatherData() {
    const selectedState = stateSelect.value;
    
    if (!selectedState) {
        showError('Please select a state');
        return;
    }

    showLoading();
    hideError();
    hideWeatherResult();

    try {
        const coordinates = STATE_COORDINATES[selectedState];
        const weatherUrl = `${BASE_URL}/current.json?key=${API_KEY}&q=${coordinates.lat},${coordinates.lon}&aqi=yes`;
        
        console.log('Fetching weather data from:', weatherUrl);
        
        const response = await fetch(weatherUrl);
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Weather API response:', data);
        
        displayWeatherData(data, selectedState);
        
    } catch (error) {
        console.error('Weather API error:', error);
        showError(`Failed to fetch weather data: ${error.message}`);
    } finally {
        hideLoading();
    }
}

function displayWeatherData(data, stateName) {
    try {
        // Update location info
        locationName.textContent = `${stateName}, India`;
        currentDate.textContent = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Update temperature and weather condition
        temperature.textContent = Math.round(data.current.temp_c);
        weatherDescription.textContent = data.current.condition.text;
        
        // Set weather icon
        const iconUrl = `https:${data.current.condition.icon}`;
        weatherIcon.src = iconUrl;
        weatherIcon.alt = data.current.condition.text;

        // Update weather details
        feelsLike.textContent = `${Math.round(data.current.feelslike_c)}°C`;
        humidity.textContent = `${data.current.humidity}%`;
        pressure.textContent = `${data.current.pressure_mb} mb`;
        windSpeed.textContent = `${data.current.wind_kph} km/h ${data.current.wind_dir}`;
        visibility.textContent = `${data.current.vis_km} km`;
        uvIndex.textContent = data.current.uv;

        showWeatherResult();
        
    } catch (error) {
        console.error('Error displaying weather data:', error);
        showError('Error displaying weather data. Please try again.');
    }
}

function showLoading() {
    loadingSpinner.classList.remove('hidden');
    getWeatherBtn.disabled = true;
    getWeatherBtn.textContent = 'Loading...';
}

function hideLoading() {
    loadingSpinner.classList.add('hidden');
    getWeatherBtn.disabled = false;
    getWeatherBtn.textContent = 'Get Weather';
}

function showWeatherResult() {
    weatherResult.classList.remove('hidden');
}

function hideWeatherResult() {
    weatherResult.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to the container
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// Add keyboard support
stateSelect.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && this.value) {
        getWeatherData();
    }
});

// Add weather icon error handling
weatherIcon.addEventListener('error', function() {
    this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjI1IiB5PSIzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XZWF0aGVyPC90ZXh0Pgo8L3N2Zz4K';
});
