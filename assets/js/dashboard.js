// HOMI Dashboard JavaScript
// Complete functionality for smart home dashboard

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initDashboard();
});

function initDashboard() {
    // Initialize all dashboard components
    initTabNavigation();
    initMockData();
    initDeviceControls();
    initCharts();
    initVoiceControl();
    initEnvironmentControls();
    initRealTimeUpdates();
    initInteractiveElements();
    
    console.log('HOMI Dashboard initialized successfully!');
}

// Tab Navigation System
function initTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Initialize tab-specific functionality
            initTabContent(targetTab);
        });
    });
}

// Tab-specific initialization
function initTabContent(tabName) {
    switch(tabName) {
        case 'overview':
            updateOverviewData();
            initEnergyChart();
            break;
        case 'rooms':
            updateRoomData();
            break;
        case 'energy':
            initEnergyCharts();
            break;
        case 'security':
            updateSecurityData();
            break;
        case 'voice':
            initVoiceInterface();
            break;
        case 'environment':
            initEnvironmentalCharts();
            break;
    }
}

// Mock Data System
const mockData = {
    temperature: 24,
    humidity: 68,
    energy: 2.4,
    security: 'secure',
    devices: {
        lighting: { total: 12, active: 8 },
        climate: { total: 6, active: 3 },
        security: { total: 8, active: 8 },
        entertainment: { total: 5, active: 2 },
        appliances: { total: 10, active: 6 },
        garden: { total: 4, active: 1 }
    },
    rooms: {
        'living-room': { temp: 24, humidity: 68, occupied: true, devices: '8/12' },
        'kitchen': { temp: 22, humidity: 72, occupied: false, devices: '5/8' },
        'bedroom': { temp: 23, humidity: 65, occupied: true, devices: '4/6' },
        'bathroom': { temp: 25, humidity: 85, occupied: false, devices: '3/4' },
        'study': { temp: 23, humidity: 60, occupied: false, devices: '2/5' },
        'garden': { temp: 26, humidity: 45, occupied: false, devices: '1/4' }
    },
    activity: [
        { icon: 'fas fa-lightbulb', text: 'Living room lights turned on', time: '2 minutes ago' },
        { icon: 'fas fa-thermometer-half', text: 'Thermostat adjusted to 24°C', time: '5 minutes ago' },
        { icon: 'fas fa-lock', text: 'Front door locked', time: '15 minutes ago' },
        { icon: 'fas fa-camera', text: 'Motion detected in garden', time: '1 hour ago' }
    ],
    voiceCommands: [
        { command: 'Turn on living room lights', user: 'Alex', time: '2 minutes ago', status: 'success' },
        { command: 'Set temperature to 24 degrees', user: 'Alex', time: '5 minutes ago', status: 'success' },
        { command: 'Play music in kitchen', user: 'Sarah', time: '15 minutes ago', status: 'error' },
        { command: 'Lock front door', user: 'Alex', time: '1 hour ago', status: 'success' }
    ]
};

function initMockData() {
    // Update header stats
    updateElement('currentTemp', `${mockData.temperature}°C`);
    updateElement('energyUsage', `${mockData.energy}kW`);
    
    // Update device counts
    Object.entries(mockData.devices).forEach(([category, data]) => {
        const element = document.querySelector(`.device-category:has(.category-icon .fa-${getCategoryIcon(category)})`);
        if (element) {
            const statusIndicator = element.querySelector('.status-indicator');
            statusIndicator.textContent = `${data.active} active`;
            statusIndicator.classList.toggle('active', data.active > 0);
        }
    });
    
    // Update recent activity
    updateRecentActivity();
}

function getCategoryIcon(category) {
    const icons = {
        lighting: 'lightbulb',
        climate: 'snowflake',
        security: 'camera',
        entertainment: 'speaker',
        appliances: 'plug',
        garden: 'seedling'
    };
    return icons[category] || 'microchip';
}

function updateRecentActivity() {
    const activityContainer = document.querySelector('.activity-timeline');
    if (!activityContainer) return;
    
    activityContainer.innerHTML = mockData.activity.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-details">
                <p>${activity.text}</p>
                <span class="time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// Device Controls
function initDeviceControls() {
    // Room control buttons
    document.querySelectorAll('.control-btn').forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
            const roomCard = button.closest('.room-card');
            const roomId = roomCard?.getAttribute('data-room');
            
            if (roomId) {
                updateDeviceStatus(roomId, button);
            }
        });
    });
    
    // Schedule toggles
    document.querySelectorAll('.schedule-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const icon = toggle.querySelector('i');
            const statusElement = toggle.closest('.schedule-item').querySelector('.schedule-status');
            
            if (icon.classList.contains('fa-toggle-on')) {
                icon.classList.replace('fa-toggle-on', 'fa-toggle-off');
                statusElement.textContent = 'Inactive';
                statusElement.classList.remove('active');
            } else {
                icon.classList.replace('fa-toggle-off', 'fa-toggle-on');
                statusElement.textContent = 'Active';
                statusElement.classList.add('active');
            }
        });
    });
    
    // Security arm/disarm
    const securityArmBtn = document.querySelector('.security-arm');
    if (securityArmBtn) {
        securityArmBtn.addEventListener('click', () => {
            const isArmed = securityArmBtn.classList.contains('active');
            securityArmBtn.classList.toggle('active');
            securityArmBtn.innerHTML = isArmed ? 
                '<i class="fas fa-shield"></i> Disarmed' : 
                '<i class="fas fa-shield-alt"></i> Armed';
        });
    }
    
    // Emergency buttons
    document.querySelectorAll('.emergency-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const emergencyType = btn.classList[1]; // panic, fire, or medical
            showEmergencyDialog(emergencyType);
        });
    });
}

function updateDeviceStatus(roomId, button) {
    const deviceType = button.querySelector('span').textContent.toLowerCase();
    console.log(`Toggling ${deviceType} in ${roomId}`);
    
    // Add visual feedback
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
    
    // Update mock data and trigger real-time updates
    addActivityItem(`${deviceType} ${button.classList.contains('active') ? 'turned on' : 'turned off'} in ${roomId.replace('-', ' ')}`);
}

function addActivityItem(text) {
    const newActivity = {
        icon: 'fas fa-home',
        text: text,
        time: 'Just now'
    };
    
    mockData.activity.unshift(newActivity);
    mockData.activity = mockData.activity.slice(0, 4); // Keep only 4 recent items
    updateRecentActivity();
}

function showEmergencyDialog(type) {
    const messages = {
        panic: 'Are you sure you want to activate the panic alarm? This will alert emergency services.',
        fire: 'Are you sure you want to trigger the fire alarm? This will alert the fire department.',
        medical: 'Are you sure you want to request medical assistance? This will alert emergency medical services.'
    };
    
    if (confirm(messages[type])) {
        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} emergency alert activated! Help is on the way.`);
        addActivityItem(`${type.charAt(0).toUpperCase() + type.slice(1)} emergency button activated`);
    }
}

// Charts Integration
function initCharts() {
    initEnergyChart();
}

function initEnergyChart() {
    const canvas = document.getElementById('energyChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Generate sample data
    const labels = Array.from({length: 24}, (_, i) => `${i}:00`);
    const data = Array.from({length: 24}, () => Math.random() * 5 + 1);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Energy Usage (kW)',
                data: data,
                borderColor: 'rgb(14, 165, 233)',
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                }
            },
            layout: {
                padding: 0
            },
            interaction: {
                intersect: false
            }
        }
    });
}

function initEnergyCharts() {
    // Daily Consumption Chart
    const dailyCanvas = document.getElementById('dailyConsumptionChart');
    if (dailyCanvas) {
        const ctx = dailyCanvas.getContext('2d');
        const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
        const consumption = Array.from({length: 24}, () => Math.random() * 4 + 0.5);
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hours,
                datasets: [{
                    label: 'Consumption (kWh)',
                    data: consumption,
                    backgroundColor: 'rgba(14, 165, 233, 0.6)',
                    borderColor: 'rgb(14, 165, 233)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
    
    // Device Breakdown Chart
    const deviceCanvas = document.getElementById('deviceBreakdownChart');
    if (deviceCanvas) {
        const ctx = deviceCanvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Lighting', 'Climate', 'Appliances', 'Entertainment'],
                datasets: [{
                    data: [20, 40, 30, 10],
                    backgroundColor: [
                        'rgb(245, 158, 11)',
                        'rgb(14, 165, 233)',
                        'rgb(16, 185, 129)',
                        'rgb(139, 92, 246)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Monthly Comparison Chart
    const monthlyCanvas = document.getElementById('monthlyComparisonChart');
    if (monthlyCanvas) {
        const ctx = monthlyCanvas.getContext('2d');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const usage = [280, 260, 320, 290, 250, 285];
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Usage (kWh)',
                    data: usage,
                    borderColor: 'rgb(14, 165, 233)',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
}

function initEnvironmentalCharts() {
    const envCanvas = document.getElementById('environmentalTrendsChart');
    if (!envCanvas) return;
    
    const ctx = envCanvas.getContext('2d');
    const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Temperature (°C)',
                data: Array.from({length: 24}, () => Math.random() * 5 + 22),
                borderColor: 'rgb(239, 68, 68)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                yAxisID: 'y'
            }, {
                label: 'Humidity (%)',
                data: Array.from({length: 24}, () => Math.random() * 20 + 60),
                borderColor: 'rgb(14, 165, 233)',
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            }
        }
    });
}

function initAnalyticsCharts() {
    // Hourly Usage Chart
    const hourlyCanvas = document.getElementById('hourlyUsageChart');
    if (hourlyCanvas) {
        const ctx = hourlyCanvas.getContext('2d');
        const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
        const usage = Array.from({length: 24}, () => Math.random() * 100);
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hours,
                datasets: [{
                    label: 'Device Usage',
                    data: usage,
                    backgroundColor: 'rgba(14, 165, 233, 0.6)',
                    borderColor: 'rgb(14, 165, 233)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
    
    // Performance Chart
    const performanceCanvas = document.getElementById('performanceChart');
    if (performanceCanvas) {
        const ctx = performanceCanvas.getContext('2d');
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [{
                    label: 'Response Time',
                    data: [1.2, 1.1, 1.3, 1.0, 1.2, 1.1, 1.2],
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true
                }, {
                    label: 'Network Stability',
                    data: [98, 99, 97, 99, 98, 99, 98],
                    borderColor: 'rgb(14, 165, 233)',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Voice Control System
function initVoiceControl() {
    const startBtn = document.getElementById('startListening');
    const voiceText = document.getElementById('voiceText');
    let isListening = false;
    
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            if (!isListening) {
                startListening();
            } else {
                stopListening();
            }
        });
    }
    
    function startListening() {
        isListening = true;
        startBtn.innerHTML = '<i class="fas fa-stop"></i><span>Stop Listening</span>';
        startBtn.classList.add('listening');
        voiceText.textContent = 'Listening... Say a command';
        
        // Simulate voice recognition
        setTimeout(() => {
            const commands = [
                'Turn on living room lights',
                'Set temperature to 22 degrees',
                'Show security cameras',
                'What\'s the weather like?'
            ];
            const command = commands[Math.floor(Math.random() * commands.length)];
            voiceText.textContent = `"${command}"`;
            
            setTimeout(() => {
                executeVoiceCommand(command);
                stopListening();
            }, 2000);
        }, 3000);
    }
    
    function stopListening() {
        isListening = false;
        startBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Start Listening</span>';
        startBtn.classList.remove('listening');
        voiceText.textContent = 'Say "Hey Homi" to activate voice control';
    }
    
    function executeVoiceCommand(command) {
        voiceText.textContent = `Executing: "${command}"`;
        
        // Add to command history
        const historyList = document.querySelector('.history-list');
        if (historyList) {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-icon success">
                    <i class="fas fa-check"></i>
                </div>
                <div class="history-details">
                    <span class="command">"${command}"</span>
                    <span class="user">by Current User</span>
                    <span class="time">Just now</span>
                </div>
                <div class="execution-status success">Executed</div>
            `;
            historyList.insertBefore(historyItem, historyList.firstChild);
            
            // Keep only latest 4 items
            while (historyList.children.length > 4) {
                historyList.removeChild(historyList.lastChild);
            }
        }
        
        // Add to activity log
        addActivityItem(`Voice command executed: ${command}`);
    }
    
    // Voice settings
    const settingSliders = document.querySelectorAll('.setting-slider');
    settingSliders.forEach(slider => {
        const valueSpan = slider.nextElementSibling;
        if (valueSpan) {
            slider.addEventListener('input', () => {
                valueSpan.textContent = slider.value;
            });
        }
    });
}

function initVoiceInterface() {
    // Initialize voice assistant animation
    const waves = document.querySelectorAll('.wave');
    waves.forEach((wave, index) => {
        wave.style.animationDelay = `${index * 0.7}s`;
    });
    
    // Update voice command history
    updateVoiceHistory();
}

function updateVoiceHistory() {
    const historyContainer = document.querySelector('.history-list');
    if (!historyContainer) return;
    
    historyContainer.innerHTML = mockData.voiceCommands.map(cmd => `
        <div class="history-item">
            <div class="history-icon ${cmd.status}">
                <i class="fas fa-${cmd.status === 'success' ? 'check' : 'times'}"></i>
            </div>
            <div class="history-details">
                <span class="command">"${cmd.command}"</span>
                <span class="user">by ${cmd.user}</span>
                <span class="time">${cmd.time}</span>
            </div>
            <div class="execution-status ${cmd.status}">
                ${cmd.status === 'success' ? 'Executed' : 'Failed'}
            </div>
        </div>
    `).join('');
}

// Environment Controls
function initEnvironmentControls() {
    // Temperature controls
    const tempBtns = document.querySelectorAll('.temp-btn');
    const tempDisplay = document.querySelector('.temp-display');
    
    tempBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            let currentTemp = parseInt(tempDisplay.textContent);
            if (btn.classList.contains('increase')) {
                currentTemp = Math.min(currentTemp + 1, 30);
            } else {
                currentTemp = Math.max(currentTemp - 1, 16);
            }
            tempDisplay.textContent = `${currentTemp}°C`;
            updateElement('currentTemp', `${currentTemp}°C`);
            mockData.temperature = currentTemp;
        });
    });
    
    // Humidity slider
    const humiditySlider = document.querySelector('.humidity-slider');
    const humidityValue = document.querySelector('.humidity-value');
    
    if (humiditySlider) {
        humiditySlider.addEventListener('input', () => {
            humidityValue.textContent = `${humiditySlider.value}%`;
            mockData.humidity = parseInt(humiditySlider.value);
        });
    }
    
    // Fan speed controls
    const speedBtns = document.querySelectorAll('.speed-btn');
    const fanStatus = document.querySelector('.fan-status');
    
    speedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            speedBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const speed = btn.getAttribute('data-speed');
            const speedNames = { '1': 'Low', '2': 'Medium', '3': 'High', '4': 'Max' };
            fanStatus.textContent = `${speedNames[speed]} Speed`;
        });
    });
    
    // Apply recommendation buttons
    document.querySelectorAll('.apply-btn:not(.disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.textContent = 'Applied';
            btn.classList.add('disabled');
            const recommendation = btn.closest('.recommendation-item');
            recommendation.style.opacity = '0.7';
            
            addActivityItem('Environmental recommendation applied');
        });
    });
}

// Real-time Updates
function initRealTimeUpdates() {
    // Update data every 30 seconds
    setInterval(() => {
        updateRealTimeData();
    }, 30000);
    
    // Update time displays every minute
    setInterval(() => {
        updateTimeDisplays();
    }, 60000);
}

function updateRealTimeData() {
    // Slightly vary temperature and humidity
    mockData.temperature += (Math.random() - 0.5) * 0.5;
    mockData.temperature = Math.max(20, Math.min(28, mockData.temperature));
    
    mockData.humidity += (Math.random() - 0.5) * 2;
    mockData.humidity = Math.max(40, Math.min(80, mockData.humidity));
    
    // Update energy usage
    mockData.energy += (Math.random() - 0.5) * 0.2;
    mockData.energy = Math.max(1, Math.min(5, mockData.energy));
    
    // Update displays
    updateElement('currentTemp', `${Math.round(mockData.temperature)}°C`);
    updateElement('energyUsage', `${mockData.energy.toFixed(1)}kW`);
    
    // Update room temperatures
    Object.keys(mockData.rooms).forEach(roomId => {
        const roomCard = document.querySelector(`.room-card[data-room="${roomId}"]`);
        if (roomCard) {
            const tempElement = roomCard.querySelector('.room-temp');
            if (tempElement) {
                const roomTemp = mockData.temperature + (Math.random() - 0.5) * 2;
                tempElement.textContent = `${Math.round(roomTemp)}°C`;
            }
        }
    });
}

function updateTimeDisplays() {
    const timeElements = document.querySelectorAll('.time');
    timeElements.forEach(element => {
        if (element.textContent === 'Just now') {
            element.textContent = '1 minute ago';
        } else if (element.textContent.includes('minute')) {
            const minutes = parseInt(element.textContent) + 1;
            element.textContent = `${minutes} minutes ago`;
        }
    });
}

// Interactive Elements
function initInteractiveElements() {
    // Add hover effects to cards
    document.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
    
    // Smooth scrolling for footer links
    document.querySelectorAll('.footer-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetTab = document.querySelector(`[data-tab="${targetId}"]`);
            if (targetTab) {
                targetTab.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
    
    // Add click animations to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });
    
    // Initialize tooltips for status indicators
    initTooltips();
    
    // Initialize loading states
    initLoadingStates();
}

function initTooltips() {
    // Add tooltips to status dots
    document.querySelectorAll('.status-dot').forEach(dot => {
        const status = dot.classList.contains('green') ? 'Online' : 
                     dot.classList.contains('yellow') ? 'Warning' : 'Offline';
        dot.title = status;
    });
    
    // Add tooltips to device icons
    document.querySelectorAll('.device-icon i').forEach(icon => {
        const deviceCard = icon.closest('.device-card');
        if (deviceCard) {
            const deviceName = deviceCard.querySelector('h4')?.textContent;
            icon.title = deviceName;
        }
    });
}

function initLoadingStates() {
    // Simulate loading for charts
    document.querySelectorAll('.chart-container canvas').forEach(canvas => {
        const container = canvas.parentElement;
        container.classList.add('loading');
        
        setTimeout(() => {
            container.classList.remove('loading');
        }, 1000);
    });
}

// Update Overview Data
function updateOverviewData() {
    // Update welcome message based on time
    const hour = new Date().getHours();
    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17) greeting = 'Good Evening';
    
    const welcomeText = document.querySelector('.welcome-text h2');
    if (welcomeText) {
        welcomeText.textContent = `${greeting}, Alex!`;
    }
    
    // Update weather
    const weatherIcon = document.querySelector('.weather-icon');
    const condition = document.querySelector('.condition');
    
    if (weatherIcon && condition) {
        const conditions = [
            { icon: 'fas fa-sun', text: 'Sunny' },
            { icon: 'fas fa-cloud', text: 'Cloudy' },
            { icon: 'fas fa-cloud-sun', text: 'Partly Cloudy' }
        ];
        
        const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
        weatherIcon.className = `${randomCondition.icon} weather-icon`;
        condition.textContent = randomCondition.text;
    }
}

// Update Room Data
function updateRoomData() {
    Object.entries(mockData.rooms).forEach(([roomId, data]) => {
        const roomCard = document.querySelector(`.room-card[data-room="${roomId}"]`);
        if (!roomCard) return;
        
        // Update occupancy status
        const statusElement = roomCard.querySelector('.room-status');
        statusElement.textContent = data.occupied ? 'Occupied' : 'Vacant';
        statusElement.classList.toggle('occupied', data.occupied);
        statusElement.classList.toggle('vacant', !data.occupied);
        
        // Update stats
        const humidityValue = roomCard.querySelector('.stat .value');
        if (humidityValue) {
            humidityValue.textContent = `${data.humidity}%`;
        }
        
        const deviceValue = roomCard.querySelectorAll('.stat .value')[1];
        if (deviceValue) {
            deviceValue.textContent = data.devices;
        }
    });
}

// Update Security Data
function updateSecurityData() {
    // Update camera status randomly
    document.querySelectorAll('.camera-feed').forEach((feed, index) => {
        const statusDot = feed.querySelector('.status-dot');
        const statusText = feed.querySelector('.camera-status span:last-child');
        
        // 90% chance of being online
        const isOnline = Math.random() > 0.1;
        
        if (isOnline) {
            statusDot.className = 'status-dot green';
            statusText.textContent = 'Live';
        } else {
            statusDot.className = 'status-dot yellow';
            statusText.textContent = 'Offline';
        }
    });
}

// Utility Functions
function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function generateRandomData(length, min = 0, max = 100) {
    return Array.from({length}, () => Math.random() * (max - min) + min);
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Error Handling
window.addEventListener('error', (e) => {
    console.error('Dashboard Error:', e.error);
    // You could implement user-friendly error messages here
});

// Initialize everything when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}

// Export functions for potential external use
window.HOMIDashboard = {
    updateRealTimeData,
    addActivityItem,
    updateElement,
    mockData
};
