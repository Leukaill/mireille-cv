// DOM elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const weatherContent = document.getElementById('weatherContent');
const errorMessage = document.getElementById('errorMessage');

// Weather data elements
const cityName = document.getElementById('cityName');
const dateElement = document.getElementById('date');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const weatherDesc = document.getElementById('weatherDesc');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');
const pressure = document.getElementById('pressure');
const forecastGrid = document.getElementById('forecastGrid');

// Weather icon mapping
const weatherIcons = {
    'clear': 'fa-sun',
    'clouds': 'fa-cloud',
    'rain': 'fa-cloud-rain',
    'drizzle': 'fa-cloud-rain',
    'thunderstorm': 'fa-bolt',
    'snow': 'fa-snowflake',
    'mist': 'fa-smog',
    'smoke': 'fa-smog',
    'haze': 'fa-smog',
    'fog': 'fa-smog'
};

// Sample weather data (since we're not using a real API)
const sampleWeatherData = {
    'kigali': {
        name: 'Kigali',
        temp: 25,
        description: 'Partly Cloudy',
        weather: 'clouds',
        humidity: 65,
        windSpeed: 12,
        visibility: 10,
        pressure: 1013
    },
    'nairobi': {
        name: 'Nairobi',
        temp: 22,
        description: 'Sunny',
        weather: 'clear',
        humidity: 55,
        windSpeed: 15,
        visibility: 10,
        pressure: 1015
    },
    'kampala': {
        name: 'Kampala',
        temp: 27,
        description: 'Rainy',
        weather: 'rain',
        humidity: 80,
        windSpeed: 10,
        visibility: 8,
        pressure: 1010
    },
    'dar es salaam': {
        name: 'Dar es Salaam',
        temp: 30,
        description: 'Hot and Humid',
        weather: 'clear',
        humidity: 75,
        windSpeed: 8,
        visibility: 9,
        pressure: 1012
    },
    'addis ababa': {
        name: 'Addis Ababa',
        temp: 18,
        description: 'Cool and Cloudy',
        weather: 'clouds',
        humidity: 60,
        windSpeed: 14,
        visibility: 10,
        pressure: 1018
    },
    'london': {
        name: 'London',
        temp: 15,
        description: 'Rainy',
        weather: 'rain',
        humidity: 85,
        windSpeed: 20,
        visibility: 7,
        pressure: 1008
    },
    'paris': {
        name: 'Paris',
        temp: 17,
        description: 'Partly Cloudy',
        weather: 'clouds',
        humidity: 70,
        windSpeed: 12,
        visibility: 9,
        pressure: 1011
    },
    'new york': {
        name: 'New York',
        temp: 20,
        description: 'Clear Sky',
        weather: 'clear',
        humidity: 60,
        windSpeed: 18,
        visibility: 10,
        pressure: 1014
    },
    'tokyo': {
        name: 'Tokyo',
        temp: 23,
        description: 'Sunny',
        weather: 'clear',
        humidity: 65,
        windSpeed: 10,
        visibility: 10,
        pressure: 1016
    },
    'dubai': {
        name: 'Dubai',
        temp: 35,
        description: 'Very Hot',
        weather: 'clear',
        humidity: 45,
        windSpeed: 15,
        visibility: 10,
        pressure: 1009
    }
};

// Initialize with default city
window.addEventListener('load', () => {
    displayWeather('kigali');
});

// Search functionality
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

function searchWeather() {
    const city = cityInput.value.trim().toLowerCase();
    if (city) {
        displayWeather(city);
    }
}

function displayWeather(city) {
    // Show loading
    loading.classList.remove('hidden');
    weatherContent.classList.remove('active');
    errorMessage.classList.remove('active');
    
    // Simulate API call delay
    setTimeout(() => {
        const weatherData = sampleWeatherData[city];
        
        if (weatherData) {
            // Update weather display
            cityName.textContent = weatherData.name;
            dateElement.textContent = getCurrentDate();
            temp.textContent = weatherData.temp;
            weatherDesc.textContent = weatherData.description;
            humidity.textContent = weatherData.humidity + '%';
            windSpeed.textContent = weatherData.windSpeed + ' km/h';
            visibility.textContent = weatherData.visibility + ' km';
            pressure.textContent = weatherData.pressure + ' hPa';
            
            // Update weather icon
            const iconClass = weatherIcons[weatherData.weather] || 'fa-sun';
            weatherIcon.innerHTML = `<i class="fas ${iconClass}"></i>`;
            
            // Generate forecast
            generateForecast(weatherData);
            
            // Show weather content
            loading.classList.add('hidden');
            weatherContent.classList.add('active');
        } else {
            // Show error
            loading.classList.add('hidden');
            errorMessage.classList.add('active');
        }
    }, 1000);
}

function getCurrentDate() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const now = new Date();
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    
    return `${dayName}, ${monthName} ${date}, ${year}`;
}

function generateForecast(currentWeather) {
    forecastGrid.innerHTML = '';
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const weatherTypes = ['clear', 'clouds', 'rain', 'clouds', 'clear'];
    
    for (let i = 0; i < 5; i++) {
        const tempVariation = Math.floor(Math.random() * 6) - 3;
        const forecastTemp = currentWeather.temp + tempVariation;
        const iconClass = weatherIcons[weatherTypes[i]];
        
        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        forecastItem.innerHTML = `
            <div class="forecast-day">${days[i]}</div>
            <div class="forecast-icon">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="forecast-temp">${forecastTemp}°C</div>
        `;
        
        forecastGrid.appendChild(forecastItem);
    }
}

// Add some interactivity
cityInput.addEventListener('focus', () => {
    cityInput.select();
});

// Console message
console.log('%c🌤️ Weather Dashboard by Mireille! 🌤️', 'color: #FFB6D9; font-size: 16px; font-weight: bold;');
console.log('%cTry searching for: Kigali, Nairobi, Kampala, London, Paris, New York, Tokyo, Dubai', 'color: #B4E7CE; font-size: 12px;');
