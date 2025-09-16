// Groundwater Monitoring System - Complete Application Logic
// SIH 2024 Prototype

// Global Application State
const AppState = {
    currentRole: null,
    currentLanguage: 'en',
    currentSection: 'dashboard',
    isOnline: navigator.onLine,
    autoRefresh: true,
    refreshInterval: null,
    notifications: [],
    userData: null
};

// Language Translations
const translations = {
    en: {
        appTitle: 'Groundwater Monitoring System',
        appSubtitle: 'Real-time DWLR Station Network',
        roleSelectionTitle: 'Select Your Role',
        farmer: 'Farmer',
        policymaker: 'Policy Maker',
        planner: 'Planner',
        researcher: 'Researcher',
        enterDashboard: 'Enter Dashboard',
        dashboardTitle: 'Dashboard Overview',
        mapTitle: 'Groundwater Status Map',
        navTitle: 'Groundwater Dashboard',
        navSubtitle: 'Real-time Monitoring'
    },
    hi: {
        appTitle: 'भूजल निगरानी प्रणाली',
        appSubtitle: 'रियल-टाइम डीडब्ल्यूएलआर स्टेशन नेटवर्क',
        roleSelectionTitle: 'अपनी भूमिका चुनें',
        farmer: 'किसान',
        policymaker: 'नीति निर्माता',
        planner: 'योजनाकार',
        researcher: 'शोधकर्ता',
        enterDashboard: 'डैशबोर्ड में प्रवेश करें',
        dashboardTitle: 'डैशबोर्ड अवलोकन',
        mapTitle: 'भूजल स्थिति मानचित्र',
        navTitle: 'भूजल डैशबोर्ड',
        navSubtitle: 'रियल-टाइम निगरानी'
    }
};

// Sample Data for Different Roles
const RoleData = {
    farmer: {
        location: {
            name: 'Pune, Maharashtra',
            coordinates: [18.5204, 73.8567],
            district: 'Pune',
            state: 'Maharashtra',
            nearbyStations: [
                { id: 'MH001', name: 'Pune Central', distance: '2.3 km', status: 'normal', waterLevel: 45.2 },
                { id: 'MH002', name: 'Hadapsar', distance: '5.1 km', status: 'warning', waterLevel: 32.8 },
                { id: 'MH003', name: 'Kothrud', distance: '7.8 km', status: 'normal', waterLevel: 48.6 }
            ]
        },
        metrics: [
            { 
                icon: 'water-level', 
                title: 'Local Water Level', 
                value: '42.3m', 
                trend: 'negative', 
                trendText: '-2.1m this week',
                description: 'Current groundwater level in your area'
            },
            { 
                icon: 'rainfall', 
                title: 'Monsoon Progress', 
                value: '68%', 
                trend: 'positive', 
                trendText: '+12% above normal',
                description: 'Seasonal rainfall compared to average'
            },
            { 
                icon: 'soil', 
                title: 'Soil Moisture', 
                value: '34%', 
                trend: 'warning', 
                trendText: 'Moderate levels',
                description: 'Root zone soil moisture content'
            },
            { 
                icon: 'irrigation', 
                title: 'Irrigation Advisory', 
                value: 'Today', 
                trend: 'info', 
                trendText: 'Morning irrigation recommended',
                description: 'AI-based irrigation scheduling'
            }
        ],
        charts: [
            { title: 'Daily Water Level Trend', type: 'line', data: 'waterLevel' },
            { title: 'Soil Moisture Analysis', type: 'bar', data: 'soilMoisture' },
            { title: 'Irrigation Schedule', type: 'calendar', data: 'irrigation' },
            { title: 'Crop Water Requirement', type: 'gauge', data: 'cropWater' }
        ]
    },
    
    policymaker: {
        metrics: [
            { 
                icon: 'stations', 
                title: 'Active DWLR Stations', 
                value: '5,260', 
                trend: 'positive', 
                trendText: '+23 new stations',
                description: 'Total operational monitoring stations'
            },
            { 
                icon: 'critical', 
                title: 'Critical Zones', 
                value: '47', 
                trend: 'warning', 
                trendText: '+8 this month',
                description: 'Areas requiring immediate intervention'
            },
            { 
                icon: 'budget', 
                title: 'Budget Utilization', 
                value: '₹342Cr', 
                trend: 'positive', 
                trendText: '68% of allocated funds',
                description: 'Groundwater project expenditure'
            },
            { 
                icon: 'compliance', 
                title: 'Policy Compliance', 
                value: '73%', 
                trend: 'positive', 
                trendText: '+15% improvement',
                description: 'State-wise policy adherence'
            }
        ],
        charts: [
            { title: 'State-wise Water Status', type: 'map', data: 'stateStatus' },
            { title: 'Drought Risk Assessment', type: 'heatmap', data: 'droughtRisk' },
            { title: 'Budget Allocation vs Usage', type: 'bar', data: 'budget' },
            { title: 'Policy Impact Analysis', type: 'line', data: 'policyImpact' }
        ]
    },
    
    planner: {
        metrics: [
            { 
                icon: 'projects', 
                title: 'Infrastructure Projects', 
                value: '89', 
                trend: 'positive', 
                trendText: '12 completed this quarter',
                description: 'Water infrastructure development'
            },
            { 
                icon: 'capacity', 
                title: 'Recharge Capacity', 
                value: '2.3BCM', 
                trend: 'positive', 
                trendText: '+18% increase',
                description: 'Annual groundwater recharge potential'
            },
            { 
                icon: 'efficiency', 
                title: 'System Efficiency', 
                value: '92%', 
                trend: 'positive', 
                trendText: 'Above target',
                description: 'Overall system performance'
            },
            { 
                icon: 'forecast', 
                title: 'Demand Forecast', 
                value: '15%', 
                trend: 'warning', 
                trendText: 'Increase expected',
                description: 'Next 5-year demand projection'
            }
        ],
        charts: [
            { title: 'Project Timeline', type: 'gantt', data: 'projectTimeline' },
            { title: 'Demand vs Supply Forecast', type: 'line', data: 'demandSupply' },
            { title: 'Infrastructure Investment', type: 'bar', data: 'investment' },
            { title: 'Regional Development Map', type: 'map', data: 'development' }
        ]
    },
    
    researcher: {
        metrics: [
            { 
                icon: 'accuracy', 
                title: 'Data Quality Score', 
                value: '98.7%', 
                trend: 'positive', 
                trendText: '+0.3% this month',
                description: 'Overall data accuracy and reliability'
            },
            { 
                icon: 'dataset', 
                title: 'Data Volume', 
                value: '2.1TB', 
                trend: 'positive', 
                trendText: 'Real-time processing',
                description: 'Total data collected and processed'
            },
            { 
                icon: 'model', 
                title: 'ML Model Accuracy', 
                value: '94.2%', 
                trend: 'positive', 
                trendText: 'Improved predictions',
                description: 'Machine learning prediction accuracy'
            },
            { 
                icon: 'studies', 
                title: 'Active Studies', 
                value: '23', 
                trend: 'positive', 
                trendText: 'Multi-parameter analysis',
                description: 'Ongoing research projects'
            }
        ],
        charts: [
            { title: 'Multi-Parameter Correlation', type: 'scatter', data: 'correlation' },
            { title: 'Anomaly Detection Results', type: 'line', data: 'anomaly' },
            { title: 'Model Performance Metrics', type: 'radar', data: 'modelPerf' },
            { title: 'Data Coverage Heatmap', type: 'heatmap', data: 'coverage' }
        ]
    }
};

// Research Reports Database
const ResearchReports = [
    {
        id: 'RPT001',
        title: 'Groundwater Depletion Analysis - Northern States',
        author: 'Dr. Priya Sharma',
        date: '2024-09-10',
        status: 'published',
        summary: 'Comprehensive analysis of groundwater depletion rates across northern Indian states with focus on Punjab, Haryana, and Rajasthan.',
        findings: [
            'Average depletion rate of 0.5m/year in Punjab',
            'Critical zones identified in 23 districts',
            'Correlation found between rice cultivation and depletion'
        ],
        recommendations: [
            'Implement crop diversification programs',
            'Increase recharge infrastructure by 40%',
            'Strengthen policy enforcement mechanisms'
        ],
        targetAudience: ['policymaker', 'planner'],
        category: 'depletion-analysis',
        priority: 'high',
        downloadCount: 47,
        attachments: ['data-summary.pdf', 'methodology.pdf', 'visualizations.pdf']
    },
    {
        id: 'RPT002',
        title: 'Monsoon Impact on Groundwater Recharge - 2024',
        author: 'Dr. Rajesh Kumar',
        date: '2024-09-05',
        status: 'published',
        summary: 'Analysis of 2024 monsoon season impact on groundwater recharge patterns across different geological formations.',
        findings: [
            'Overall recharge increased by 18% compared to 2023',
            'Western states showed maximum benefit',
            'Urban areas showed 30% less recharge efficiency'
        ],
        recommendations: [
            'Enhance urban recharge structures',
            'Promote rainwater harvesting in cities',
            'Optimize reservoir operations for recharge'
        ],
        targetAudience: ['policymaker', 'planner'],
        category: 'recharge-study',
        priority: 'medium',
        downloadCount: 32,
        attachments: ['recharge-maps.pdf', 'statistical-analysis.pdf']
    },
    {
        id: 'RPT003',
        title: 'Machine Learning Models for Water Level Prediction',
        author: 'Dr. Anita Verma',
        date: '2024-08-28',
        status: 'published',
        summary: 'Development and validation of ML models for predicting groundwater levels using DWLR station data.',
        findings: [
            'LSTM model achieved 94.2% accuracy',
            'Seasonal patterns significantly improve predictions',
            'Real-time forecasting possible with 7-day accuracy'
        ],
        recommendations: [
            'Deploy ML models for early warning systems',
            'Integrate weather data for better predictions',
            'Establish automated alert mechanisms'
        ],
        targetAudience: ['policymaker', 'planner', 'researcher'],
        category: 'ml-prediction',
        priority: 'high',
        downloadCount: 63,
        attachments: ['model-architecture.pdf', 'validation-results.pdf', 'code-repository.zip']
    },
    {
        id: 'RPT004',
        title: 'Economic Impact of Groundwater Depletion on Agriculture',
        author: 'Dr. Suresh Patel',
        date: '2024-08-20',
        status: 'published',
        summary: 'Economic assessment of groundwater depletion impact on agricultural productivity and farmer income.',
        findings: [
            'Average income loss of ₹45,000 per farmer in critical zones',
            'Crop yield reduced by 23% in severely depleted areas',
            'Irrigation costs increased by 67% over 5 years'
        ],
        recommendations: [
            'Provide subsidies for efficient irrigation systems',
            'Support crop transition programs',
            'Establish groundwater markets'
        ],
        targetAudience: ['policymaker', 'farmer'],
        category: 'economic-impact',
        priority: 'high',
        downloadCount: 89,
        attachments: ['economic-analysis.pdf', 'farmer-survey.pdf', 'cost-benefit.pdf']
    }
];

// Sample Alerts Data
const AlertsData = [
    {
        id: 1,
        type: 'critical',
        title: 'Critical Water Level Alert',
        description: 'Water level dropped below 20m threshold at 12 stations in Rajasthan. Immediate intervention required.',
        location: 'Rajasthan',
        time: '5 minutes ago',
        priority: 'high',
        actions: ['acknowledge', 'escalate', 'dismiss']
    },
    {
        id: 2,
        type: 'warning',
        title: 'Declining Trend Detected',
        description: 'Consistent 15% decline in groundwater levels across Maharashtra over the past 14 days.',
        location: 'Maharashtra',
        time: '2 hours ago',
        priority: 'medium',
        actions: ['acknowledge', 'monitor', 'dismiss']
    },
    {
        id: 3,
        type: 'info',
        title: 'New Research Report Available',
        description: 'Dr. Priya Sharma published new analysis on groundwater depletion in northern states.',
        location: 'National',
        time: '6 hours ago',
        priority: 'low',
        actions: ['acknowledge', 'view-report', 'share']
    },
    {
        id: 4,
        type: 'critical',
        title: 'Station Communication Lost',
        description: '8 DWLR stations in Karnataka showing connectivity issues. Data transmission interrupted.',
        location: 'Karnataka',
        time: '3 hours ago',
        priority: 'high',
        actions: ['acknowledge', 'repair', 'dismiss']
    }
];

// Station Data for Live Monitoring
const StationData = {
    maharashtra: [
        { id: 'MH001', name: 'Mumbai Central', waterLevel: 45.2, status: 'normal', lastUpdate: '2 min', quality: 'excellent' },
        { id: 'MH002', name: 'Pune District', waterLevel: 32.8, status: 'warning', lastUpdate: '1 min', quality: 'good' },
        { id: 'MH003', name: 'Nashik Region', waterLevel: 52.1, status: 'normal', lastUpdate: '3 min', quality: 'excellent' },
        { id: 'MH004', name: 'Aurangabad', waterLevel: 28.3, status: 'critical', lastUpdate: '4 min', quality: 'fair' },
        { id: 'MH005', name: 'Nagpur Zone', waterLevel: 41.7, status: 'normal', lastUpdate: '2 min', quality: 'good' }
    ],
    rajasthan: [
        { id: 'RJ001', name: 'Jaipur District', waterLevel: 15.2, status: 'critical', lastUpdate: '1 min', quality: 'good' },
        { id: 'RJ002', name: 'Jodhpur Region', waterLevel: 22.7, status: 'warning', lastUpdate: '3 min', quality: 'fair' },
        { id: 'RJ003', name: 'Bikaner Zone', waterLevel: 18.9, status: 'critical', lastUpdate: '2 min', quality: 'excellent' },
        { id: 'RJ004', name: 'Udaipur Area', waterLevel: 35.4, status: 'warning', lastUpdate: '5 min', quality: 'good' }
    ],
    gujarat: [
        { id: 'GJ001', name: 'Ahmedabad Metro', waterLevel: 42.3, status: 'normal', lastUpdate: '2 min', quality: 'excellent' },
        { id: 'GJ002', name: 'Surat District', waterLevel: 51.7, status: 'normal', lastUpdate: '1 min', quality: 'excellent' },
        { id: 'GJ003', name: 'Vadodara Region', waterLevel: 38.2, status: 'warning', lastUpdate: '4 min', quality: 'good' }
    ]
};

// Application Initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌊 Groundwater Monitoring System - SIH 2024 Prototype');
    console.log('📊 Initializing application...');
    
    initializeEventListeners();
    checkOnlineStatus();
    loadStoredData();
    updateNotificationCount();
    
    // Show login screen
    showElement('loginContainer');
    
    // Initialize main app if already logged in
    if (localStorage.getItem('userRole')) {
        initializeMainApp();
    }
});

// Event Listeners Setup
function initializeEventListeners() {
    // Language toggle
    const langToggle = document.getElementById('languageToggle');
    if (langToggle) langToggle.addEventListener('click', toggleLanguage);
    
    // Role selection
    const roleCards = document.querySelectorAll('.role-card');
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            selectRole(this.dataset.role);
            handleLogin();
        });
    });
    
    // Login button
    const loginBtn = document.getElementById('loginButton');
    if (loginBtn) loginBtn.addEventListener('click', handleLogin);
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            if (section) {
                switchSection(section);
            }
        });
    });
    
    // Initialize first section as active
    if (navLinks.length > 0) {
        const firstSection = navLinks[0].getAttribute('data-section');
        if (firstSection) {
            switchSection(firstSection);
        }
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutButton');
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    
    // Refresh button
    const refreshBtn = document.getElementById('refreshData');
    if (refreshBtn) refreshBtn.addEventListener('click', refreshAllData);
    
    // Auto refresh toggle
    const autoRefreshToggle = document.getElementById('autoRefresh');
    if (autoRefreshToggle) {
        autoRefreshToggle.addEventListener('change', function() {
            AppState.autoRefresh = this.checked;
            if (this.checked) {
                startAutoRefresh();
            } else {
                stopAutoRefresh();
            }
        });
    }
    
    // Notification center
    const notificationCenter = document.getElementById('notificationCenter');
    if (notificationCenter) notificationCenter.addEventListener('click', showNotifications);
    
    // Modal close
    const modalClose = document.getElementById('closeModal');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    
    // Filter event listeners
    setupFilterListeners();
    
    // Online/offline status
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
}

function setupFilterListeners() {
    const filters = [
        'stateFilter', 'layerFilter', 'monitoringFilter', 
        'alertFilter', 'analyticsType', 'reportType'
    ];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', function() {
                handleFilterChange(filterId, this.value);
            });
        }
    });
}

function handleFilterChange(filterId, value) {
    switch(filterId) {
        case 'stateFilter':
        case 'layerFilter':
            updateMapDisplay();
            break;
        case 'monitoringFilter':
            loadMonitoringData();
            break;
        case 'alertFilter':
            loadAlertsData();
            break;
        case 'analyticsType':
            loadAnalyticsData();
            break;
        case 'reportType':
            // Handle report type change if needed
            break;
    }
}

function handleOnline() {
    AppState.isOnline = true;
    hideElement('offlineIndicator');
    showToast('Connection restored', 'success');
    if (AppState.currentRole) {
        refreshAllData();
    }
}

function handleOffline() {
    AppState.isOnline = false;
    const offlineIndicator = document.getElementById('offlineIndicator');
    if (offlineIndicator) {
        offlineIndicator.classList.add('show');
    }
    showToast('Working offline', 'warning');
}

// Language Management
function toggleLanguage() {
    AppState.currentLanguage = AppState.currentLanguage === 'en' ? 'hi' : 'en';
    updateLanguageDisplay();
    updateAllText();
}

function updateLanguageDisplay() {
    const langText = document.getElementById('languageText');
    if (langText) {
        langText.textContent = AppState.currentLanguage === 'en' ? 'हिंदी' : 'English';
    }
}

function updateAllText() {
    const texts = translations[AppState.currentLanguage];
    
    // Update login screen
    updateTextContent('appTitle', texts.appTitle);
    updateTextContent('appSubtitle', texts.appSubtitle);
    updateTextContent('roleSelectionTitle', texts.roleSelectionTitle);
    updateTextContent('loginButtonText', texts.enterDashboard);
    
    // Update role cards
    const roleTexts = document.querySelectorAll('[data-key]');
    roleTexts.forEach(element => {
        const key = element.dataset.key;
        if (texts[key]) {
            element.textContent = texts[key];
        }
    });
    
    // Update main app
    if (AppState.currentRole) {
        updateTextContent('navTitle', texts.navTitle);
        updateTextContent('navSubtitle', texts.navSubtitle);
        updateTextContent('dashboardTitle', texts.dashboardTitle);
        updateTextContent('mapTitle', texts.mapTitle);
    }
}

function updateTextContent(id, text) {
    const element = document.getElementById(id);
    if (element && text) {
        element.textContent = text;
    }
}

// Role Selection
function selectRole(role) {
    // Remove previous selection
    document.querySelectorAll('.role-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Select new role
    const selectedCard = document.querySelector(`[data-role="${role}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    AppState.currentRole = role;
    const loginBtn = document.getElementById('loginButton');
    if (loginBtn) {
        loginBtn.disabled = false;
    }
}

// Authentication
function handleLogin() {
    if (!AppState.currentRole) {
        showToast('Please select a role first', 'error');
        return;
    }
    
    const loginBtn = document.getElementById('loginButton');
    const loginText = document.getElementById('loginButtonText');
    const loginLoader = document.getElementById('buttonLoader');
    
    // Show loading state
    if (loginText) loginText.style.display = 'none';
    if (loginLoader) loginLoader.style.display = 'inline-block';
    if (loginBtn) loginBtn.disabled = true;
    
    // Simulate authentication
    setTimeout(() => {
        hideElement('loginContainer');
        showElement('appContainer');
        const appContainer = document.getElementById('appContainer');
        if (appContainer) {
            appContainer.classList.add('show');
        }
        
        initializeMainApp();
        showToast(`Welcome ${capitalizeFirst(AppState.currentRole)}!`, 'success');
    }, 1500);
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear app state
        AppState.currentRole = null;
        AppState.currentSection = 'dashboard';
        stopAutoRefresh();
        
        // Reset UI
        hideElement('appContainer');
        showElement('loginContainer');
        
        // Reset login form
        document.querySelectorAll('.role-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        const loginBtn = document.getElementById('loginButton');
        const loginText = document.getElementById('loginButtonText');
        const loginLoader = document.getElementById('buttonLoader');
        
        if (loginText) loginText.style.display = 'inline';
        if (loginLoader) loginLoader.style.display = 'none';
        if (loginBtn) loginBtn.disabled = true;
        
        showToast('Logged out successfully', 'info');
    }
}

function getMetricIcon(iconType) {
    const icons = {
        'water-level': '💧',
        'rainfall': '🌧️',
        'soil': '🌱',
        'irrigation': '🚰',
        'stations': '📡',
        'critical': '⚠️',
        'budget': '💰',
        'compliance': '📊',
        'projects': '🏗️',
        'capacity': '🏊',
        'efficiency': '⚡',
        'forecast': '📈',
        'accuracy': '🎯',
        'dataset': '📦',
        'model': '🤖',
        'studies': '🔬'
    };
    return icons[iconType] || '📊';
}

function getTrendIcon(trend) {
    const icons = {
        'positive': '↗️',
        'negative': '↘️',
        'warning': '⚠️',
        'info': 'ℹ️'
    };
    return icons[trend] || '→';
}

// Chart Initialization
function initializeCharts() {
    const chartContainers = document.querySelectorAll('.chart-display');
    chartContainers.forEach(container => {
        const chartType = container.dataset.chartType;
        // In a real app, you'd pass real data here
        switch(chartType) {
            case 'line': addLineChart(container); break;
            case 'bar': addBarChart(container); break;
            case 'scatter': addScatterChart(container); break;
            case 'heatmap': addHeatmapChart(container); break;
            case 'radar': addRadarChart(container); break;
            case 'gauge': addGaugeChart(container); break;
            case 'map': addMapVisualization(container); break;
            default: addGenericChart(container); break;
        }
    });
}

// Dashboard Content Loading
function loadDashboardContent() {
    const roleData = RoleData[AppState.currentRole];
    if (!roleData) return;

    const metricsGrid = document.getElementById('metricsGrid');
    const chartsGrid = document.getElementById('chartsGrid');

    if (metricsGrid) {
        // Load metrics
        metricsGrid.innerHTML = roleData.metrics.map(metric => `
            <div class="metric-card">
                <div class="metric-header">
                    <div class="metric-icon">${getMetricIcon(metric.icon)}</div>
                    <div class="metric-value">${metric.value}</div>
                </div>
                <h3 class="metric-title">${metric.title}</h3>
                <div class="metric-trend trend-${metric.trend}">
                    <span class="trend-indicator">${getTrendIcon(metric.trend)}</span>
                    ${metric.trendText}
                </div>
                <p class="metric-description">${metric.description}</p>
            </div>
        `).join('');
    }

    if (chartsGrid) {
        // Load charts
        chartsGrid.innerHTML = roleData.charts.map(chart => `
            <div class="chart-container">
                <h3>${chart.title}</h3>
                <div class="chart-display" data-chart-type="${chart.type}" data-chart-data="${chart.data}">
                    <div class="chart-placeholder">
                        ${chart.type.toUpperCase()} Chart - ${chart.title}
                    </div>
                </div>
            </div>
        `).join('');
        
        // Initialize charts with sample data
        initializeCharts();
    }
}

// Section Navigation
function switchSection(sectionName) {
    console.log('Switching to section:', sectionName);
    
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });
    
    // Load section-specific data
    switch(sectionName) {
        case 'dashboard':
            loadDashboardContent();
            break;
        case 'monitoring':
            loadMonitoringData();
            break;
        case 'analytics':
            loadAnalyticsData();
            break;
        case 'alerts':
            loadAlertsData();
            break;
        case 'reports':
            loadReportsData();
            break;
    }
}

// Main Application Initialization
function initializeMainApp() {
    updateUserDisplay();
    switchSection('dashboard');
    loadLocationDetails();
    updateMapDisplay();
    
    if (AppState.autoRefresh) {
        startAutoRefresh();
    }
}

function updateUserDisplay() {
    const roleNames = {
        farmer: 'Farmer',
        policymaker: 'Policy Maker',
        planner: 'Planner',
        researcher: 'Researcher'
    };
    
    const userRole = document.getElementById('userRole');
    if (userRole) {
        userRole.textContent = roleNames[AppState.currentRole] || 'User';
    }
}

// Location Details for Farmers
function loadLocationDetails() {
    if (AppState.currentRole !== 'farmer') {
        hideElement('locationDetails');
        return;
    }
    
    showElement('locationDetails');
    const locationData = RoleData.farmer.location;
    
    // Update location info
    const locationName = document.getElementById('locationName');
    const lastUpdated = document.getElementById('lastUpdated');
    
    if (locationName) locationName.textContent = locationData.name;
    if (lastUpdated) lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
    
    // Load nearby stations
    const nearbyStations = document.getElementById('nearbyStations');
    if (nearbyStations) {
        nearbyStations.innerHTML = locationData.nearbyStations.map(station => `
            <div class="station-item">
                <div>
                    <div class="station-name">${station.name}</div>
                    <div class="station-distance">${station.distance} • Level: ${station.waterLevel}m</div>
                </div>
                <div class="station-status status-${station.status}">${station.status}</div>
            </div>
        `).join('');
    }
    
    // Load soil data
    loadSoilData();
    
    // Load crop recommendations
    loadCropRecommendations();
    
    // Load irrigation schedule
    loadIrrigationSchedule();
}

function loadSoilData() {
    const soilData = document.getElementById('soilData');
    if (!soilData) return;
    
    const soilLevels = [
        { label: 'Surface (0-30cm)', value: '34%' },
        { label: 'Root Zone (30-60cm)', value: '28%' },
        { label: 'Deep Layer (60cm+)', value: '42%' }
    ];
    
    soilData.innerHTML = soilLevels.map(level => `
        <div class="soil-metric">
            <span class="soil-label">${level.label}:</span>
            <span class="soil-value">${level.value}</span>
        </div>
    `).join('');
}

function loadCropRecommendations() {
    const cropRecommendations = document.getElementById('cropRecommendations');
    if (!cropRecommendations) return;
    
    const crops = [
        { name: 'Rice', status: 'Suitable', statusClass: 'suitable' },
        { name: 'Wheat', status: 'Monitor closely', statusClass: 'warning' },
        { name: 'Cotton', status: 'Not recommended', statusClass: 'not-suitable' }
    ];
    
    cropRecommendations.innerHTML = crops.map(crop => `
        <div class="crop-item">
            <span class="crop-name">${crop.name}</span>
            <span class="crop-status ${crop.statusClass}">${crop.status}</span>
        </div>
    `).join('');
}

function loadIrrigationSchedule() {
    const irrigationSchedule = document.getElementById('irrigationSchedule');
    if (!irrigationSchedule) return;
    
    const schedule = [
        { day: 'Today', action: 'Irrigate - Morning', actionClass: 'recommended' },
        { day: 'Tomorrow', action: 'Skip irrigation', actionClass: 'skip' },
        { day: 'Day 3', action: 'Monitor soil', actionClass: 'monitor' }
    ];
    
    irrigationSchedule.innerHTML = schedule.map(item => `
        <div class="schedule-item">
            <span class="schedule-day">${item.day}</span>
            <span class="schedule-action ${item.actionClass}">${item.action}</span>
        </div>
    `).join('');
}

// Monitoring Data
function loadMonitoringData() {
    const monitoringGrid = document.getElementById('monitoringGrid');
    if (!monitoringGrid) return;
    
    // Get stations based on current filter
    const filter = document.getElementById('monitoringFilter')?.value || 'all';
    let stations = [];
    
    if (filter === 'local' && AppState.currentRole === 'farmer') {
        stations = RoleData.farmer.location.nearbyStations.map(station => ({
            ...station,
            location: 'Local Area'
        }));
    } else {
        // Get all stations
        Object.values(StationData).forEach(stateStations => {
            stations.push(...stateStations);
        });
        
        if (filter === 'critical') {
            stations = stations.filter(station => station.status === 'critical');
        }
    }
    
    monitoringGrid.innerHTML = stations.map(station => `
        <div class="monitoring-card">
            <div class="monitoring-header">
                <div class="station-id">${station.id || station.name}</div>
                <div class="station-status status-${station.status}">${capitalizeFirst(station.status)}</div>
            </div>
            <div class="water-level-display">
                <div class="water-level-value">${station.waterLevel}m</div>
                <div class="water-level-label">Current Level</div>
            </div>
            <div class="level-indicator">
                <div class="level-fill level-${station.status}" style="width: ${Math.min(100, (station.waterLevel / 60) * 100)}%"></div>
            </div>
            <div class="station-meta">
                <div>Quality: <span class="quality-${station.quality}">${capitalizeFirst(station.quality || 'Good')}</span></div>
                <div>Updated: ${station.lastUpdate || '1 min'} ago</div>
            </div>
        </div>
    `).join('');
}

// Analytics Data
function loadAnalyticsData() {
    const analyticsContent = document.getElementById('analyticsContent');
    if (!analyticsContent) return;
    
    const analyticsType = document.getElementById('analyticsType')?.value || 'trend';
    
    const analyticsTemplates = {
        trend: `
            <div class="analytics-grid">
                <div class="analytics-card">
                    <h4>Long-term Trends</h4>
                    <div class="trend-chart">
                        <div class="chart-display">
                            <canvas id="trendChart" width="400" height="200"></canvas>
                        </div>
                    </div>
                    <div class="trend-summary">
                        <p>Overall declining trend: -2.3% annually</p>
                        <p>Seasonal variation: 15-20m range</p>
                    </div>
                </div>
                <div class="analytics-card">
                    <h4>Seasonal Patterns</h4>
                    <div class="seasonal-chart">
                        <div class="chart-display">Seasonal Pattern Analysis</div>
                    </div>
                </div>
            </div>
        `,
        correlation: `
            <div class="analytics-grid">
                <div class="analytics-card">
                    <h4>Parameter Correlations</h4>
                    <div class="correlation-matrix">
                        <div class="chart-display">Correlation Matrix - Multiple Parameters</div>
                    </div>
                </div>
                <div class="analytics-card">
                    <h4>Statistical Analysis</h4>
                    <div class="stats-display">
                        <div class="stat-item">
                            <span class="stat-label">R-squared:</span>
                            <span class="stat-value">0.847</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">P-value:</span>
                            <span class="stat-value">&lt; 0.001</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Confidence:</span>
                            <span class="stat-value">95%</span>
                        </div>
                    </div>
                </div>
            </div>
        `,
        prediction: `
            <div class="analytics-grid">
                <div class="analytics-card">
                    <h4>ML Model Performance</h4>
                    <div class="model-metrics">
                        <div class="metric-item">
                            <span class="metric-label">Accuracy:</span>
                            <span class="metric-value">94.2%</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">RMSE:</span>
                            <span class="metric-value">2.34m</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">MAE:</span>
                            <span class="metric-value">1.89m</span>
                        </div>
                    </div>
                </div>
                <div class="analytics-card">
                    <h4>Prediction Results</h4>
                    <div class="chart-display">30-Day Forecast - AI Predictions</div>
                </div>
            </div>
        `,
        seasonal: `
            <div class="analytics-grid">
                <div class="analytics-card">
                    <h4>Monsoon Analysis</h4>
                    <div class="chart-display">Monsoon Impact on Groundwater Levels</div>
                </div>
                <div class="analytics-card">
                    <h4>Recharge Patterns</h4>
                    <div class="chart-display">Seasonal Recharge Distribution</div>
                </div>
            </div>
        `
    };
    
    analyticsContent.innerHTML = analyticsTemplates[analyticsType] || analyticsTemplates.trend;
}

// Alerts Data
function loadAlertsData() {
    const alertsList = document.getElementById('alertsList');
    if (!alertsList) return;
    
    const alertFilter = document.getElementById('alertFilter')?.value || 'all';
    let filteredAlerts = [...AlertsData];
    
    if (alertFilter !== 'all') {
        filteredAlerts = AlertsData.filter(alert => alert.type === alertFilter);
    }
    
    // Filter by role
    if (AppState.currentRole === 'farmer') {
        filteredAlerts = filteredAlerts.filter(alert => 
            alert.type === 'critical' || alert.location === 'Maharashtra' || alert.location === 'National'
        );
    }
    
    alertsList.innerHTML = filteredAlerts.map(alert => `
        <div class="alert-item ${alert.type}">
            <div class="alert-content">
                <div class="alert-main">
                    <h4 class="alert-title">${alert.title}</h4>
                    <p class="alert-description">${alert.description}</p>
                    <div class="alert-meta">
                        <span class="alert-location">${alert.location}</span>
                        <span class="alert-time">${alert.time}</span>
                        <span class="alert-priority priority-${alert.priority}">${alert.priority} priority</span>
                    </div>
                </div>
                <div class="alert-actions">
                    ${alert.actions.map(action => `
                        <button class="alert-button ${action === 'acknowledge' ? 'primary' : ''}" 
                                onclick="handleAlertAction('${alert.id}', '${action}')">
                            ${capitalizeFirst(action.replace('-', ' '))}
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Update alert counts
    updateAlertCounts(AlertsData);
}

function updateAlertCounts(alerts) {
    const counts = {
        critical: alerts.filter(a => a.type === 'critical').length,
        warning: alerts.filter(a => a.type === 'warning').length,
        info: alerts.filter(a => a.type === 'info').length,
        resolved: Math.floor(Math.random() * 200) + 100 // Simulated resolved count
    };
    
    const criticalCount = document.getElementById('criticalCount');
    const warningCount = document.getElementById('warningCount');
    const infoCount = document.getElementById('infoCount');
    const resolvedCount = document.getElementById('resolvedCount');
    
    if (criticalCount) criticalCount.textContent = counts.critical;
    if (warningCount) warningCount.textContent = counts.warning;
    if (infoCount) infoCount.textContent = counts.info;
    if (resolvedCount) resolvedCount.textContent = counts.resolved;
}

// Reports Data
function loadReportsData() {
    const reportCards = document.querySelectorAll('.report-card');
    reportCards.forEach(card => {
        card.addEventListener('click', function() {
            const reportType = this.dataset.report;
            generateReport(reportType);
        });
    });
    
    // If user is researcher, show additional research reports section
    if (AppState.currentRole === 'researcher') {
        loadResearchReports();
    }
}

function loadResearchReports() {
    const reportsSection = document.getElementById('reports');
    if (!reportsSection) return;
    
    // Add research reports section after existing reports grid
    const existingReportsGrid = reportsSection.querySelector('.reports-grid');
    
    const researchSection = document.createElement('div');
    researchSection.className = 'research-reports-section';
    researchSection.innerHTML = `
        <div class="section-divider">
            <h3>Published Research Reports</h3>
            <p>Share your research findings with policymakers and planners</p>
        </div>
        <div class="research-reports-grid" id="researchReportsGrid">
            ${ResearchReports.map(report => `
                <div class="research-report-card" data-report-id="${report.id}">
                    <div class="report-header">
                        <h4>${report.title}</h4>
                        <span class="report-status status-${report.status}">${capitalizeFirst(report.status)}</span>
                    </div>
                    <div class="report-meta">
                        <span class="report-author">By ${report.author}</span>
                        <span class="report-date">${new Date(report.date).toLocaleDateString()}</span>
                    </div>
                    <p class="report-summary">${report.summary}</p>
                    <div class="report-stats">
                        <span class="download-count">Downloads: ${report.downloadCount}</span>
                        <span class="report-priority priority-${report.priority}">${capitalizeFirst(report.priority)} Priority</span>
                    </div>
                    <div class="report-actions">
                        <button class="report-action-btn view" onclick="viewResearchReport('${report.id}')">View Report</button>
                        <button class="report-action-btn share" onclick="shareResearchReport('${report.id}')">Share</button>
                        <button class="report-action-btn download" onclick="downloadResearchReport('${report.id}')">Download</button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="create-report-section">
            <button class="create-report-btn" onclick="createNewReport()">+ Create New Research Report</button>
        </div>
    `;
    
    if (existingReportsGrid) {
        existingReportsGrid.parentNode.insertBefore(researchSection, existingReportsGrid.nextSibling);
    }
}

function generateReport(reportType) {
    const reportDisplay = document.getElementById('reportDisplay');
    if (!reportDisplay) return;
    
    // Show the report display area
    reportDisplay.style.display = 'block';
    
    const reportContent = {
        summary: {
            title: 'System Summary Report',
            content: `
                <div class="report-content">
                    <h3>Executive Summary</h3>
                    <p>Overall system health: <strong>Good (87%)</strong></p>
                    <p>Total DWLR stations: <strong>5,260</strong></p>
                    <p>Data accuracy: <strong>98.7%</strong></p>
                    
                    <h4>Key Metrics</h4>
                    <ul>
                        <li>Average water level: 45.2m</li>
                        <li>Critical stations: 47 (0.9%)</li>
                        <li>System uptime: 99.3%</li>
                        <li>Data coverage: National</li>
                    </ul>
                    
                    <h4>Regional Status</h4>
                    <div class="regional-status">
                        <div class="region-item">
                            <span class="region-name">Northern States:</span>
                            <span class="region-status critical">Critical</span>
                        </div>
                        <div class="region-item">
                            <span class="region-name">Western States:</span>
                            <span class="region-status warning">Warning</span>
                        </div>
                        <div class="region-item">
                            <span class="region-name">Southern States:</span>
                            <span class="region-status normal">Normal</span>
                        </div>
                    </div>
                </div>
            `
        },
        trend: {
            title: 'Trend Analysis Report',
            content: `
                <div class="report-content">
                    <h3>Long-term Trend Analysis</h3>
                    <p>Analysis period: <strong>Last 5 years (2019-2024)</strong></p>
                    
                    <h4>Key Findings</h4>
                    <ul>
                        <li>Overall declining trend: -2.3% annually</li>
                        <li>Seasonal variation: 15-20m range</li>
                        <li>Regional disparities: Significant</li>
                        <li>Recovery patterns: Monsoon dependent</li>
                    </ul>
                    
                    <h4>Critical Areas</h4>
                    <ul>
                        <li>Punjab: -4.2% annual decline</li>
                        <li>Rajasthan: -3.8% annual decline</li>
                        <li>Haryana: -3.1% annual decline</li>
                    </ul>
                    
                    <h4>Recommendations</h4>
                    <ul>
                        <li>Increase recharge infrastructure by 40%</li>
                        <li>Implement water conservation measures</li>
                        <li>Enhanced monitoring in critical zones</li>
                        <li>Policy interventions for over-exploited areas</li>
                    </ul>
                </div>
            `
        },
        quality: {
            title: 'Data Quality Assessment',
            content: `
                <div class="report-content">
                    <h3>Data Quality Report</h3>
                    <p>Assessment period: <strong>September 2024</strong></p>
                    
                    <h4>Quality Metrics</h4>
                    <div class="quality-metrics">
                        <div class="metric-row">
                            <span>Data completeness:</span>
                            <span class="metric-value">98.7%</span>
                            <span class="metric-status excellent">Excellent</span>
                        </div>
                        <div class="metric-row">
                            <span>Accuracy score:</span>
                            <span class="metric-value">96.2%</span>
                            <span class="metric-status good">Good</span>
                        </div>
                        <div class="metric-row">
                            <span>Timeliness:</span>
                            <span class="metric-value">99.1%</span>
                            <span class="metric-status excellent">Excellent</span>
                        </div>
                        <div class="metric-row">
                            <span>Station uptime:</span>
                            <span class="metric-value">97.8%</span>
                            <span class="metric-status good">Good</span>
                        </div>
                    </div>
                    
                    <h4>Issues Identified</h4>
                    <ul>
                        <li>23 stations require calibration</li>
                        <li>8 communication failures detected</li>
                        <li>2 hardware replacements needed</li>
                        <li>1 software update pending</li>
                    </ul>
                    
                    <h4>Action Plan</h4>
                    <ul>
                        <li>Schedule calibration for identified stations</li>
                        <li>Deploy maintenance teams for repairs</li>
                        <li>Upgrade communication infrastructure</li>
                    </ul>
                </div>
            `
        },
        export: {
            title: 'Data Export Options',
            content: `
                <div class="report-content">
                    <h3>Export Data</h3>
                    <p>Select data range and format for export:</p>
                    
                    <div class="export-form">
                        <div class="form-group">
                            <label>Date Range:</label>
                            <div class="export-options">
                                <label class="radio-option">
                                    <input type="radio" name="dateRange" value="7d" checked>
                                    Last 7 days
                                </label>
                                <label class="radio-option">
                                    <input type="radio" name="dateRange" value="30d">
                                    Last 30 days
                                </label>
                                <label class="radio-option">
                                    <input type="radio" name="dateRange" value="custom">
                                    Custom range
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>Data Type:</label>
                            <select class="export-select">
                                <option value="all">All Data</option>
                                <option value="levels">Water Levels Only</option>
                                <option value="quality">Quality Metrics</option>
                                <option value="alerts">Alerts & Notifications</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Export Format:</label>
                            <div class="export-formats">
                                <button class="export-btn csv" onclick="exportData('csv')">Export CSV</button>
                                <button class="export-btn json" onclick="exportData('json')">Export JSON</button>
                                <button class="export-btn pdf" onclick="exportData('pdf')">Export PDF</button>
                                <button class="export-btn excel" onclick="exportData('excel')">Export Excel</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }
    };
    
    const report = reportContent[reportType];
    if (report) {
        reportDisplay.innerHTML = `
            <div class="generated-report">
                <div class="report-header">
                    <h3>${report.title}</h3>
                    <p>Generated: ${new Date().toLocaleString()}</p>
                    <div class="report-id">Report ID: RPT-${Date.now().toString().substr(-6)}</div>
                    <button class="close-report-btn" onclick="closeReportDisplay()" style="float: right; background: #dc2626; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">×</button>
                </div>
                ${report.content}
                <div class="report-actions">
                    <button class="report-btn primary" onclick="downloadReport('${reportType}')">Download Report</button>
                    <button class="report-btn secondary" onclick="shareReport('${reportType}')">Share Report</button>
                    <button class="report-btn" onclick="printReport('${reportType}')">Print Report</button>
                </div>
            </div>
        `;
        
        // Scroll to report display
        reportDisplay.scrollIntoView({ behavior: 'smooth' });
    }
}

// Function to close the report display
function closeReportDisplay() {
    const reportDisplay = document.getElementById('reportDisplay');
    if (reportDisplay) {
        reportDisplay.style.display = 'none';
        reportDisplay.innerHTML = '';
    }
}

function viewResearchReport(reportId) {
    const report = ResearchReports.find(r => r.id === reportId);
    if (!report) return;
    
    const reportDisplay = document.getElementById('reportDisplay');
    if (!reportDisplay) return;
    
    // Show the report display area
    reportDisplay.style.display = 'block';
    
    reportDisplay.innerHTML = `
        <div class="research-report-view">
            <div class="report-header">
                <h2>${report.title}</h2>
                <button class="close-report-btn" onclick="closeReportDisplay()" style="float: right; background: #dc2626; color: white; border: none; padding: 8px 12px; border-radius: 3px; cursor: pointer; font-size: 16px; font-weight: bold;">×</button>
                <div class="report-meta" style="clear: both; margin-top: 10px;">
                    <span class="author">By ${report.author}</span>
                    <span class="date">${new Date(report.date).toLocaleDateString()}</span>
                    <span class="status status-${report.status}">${capitalizeFirst(report.status)}</span>
                </div>
            </div>
            
            <div class="report-summary">
                <h3>Executive Summary</h3>
                <p>${report.summary}</p>
            </div>
            
            <div class="report-findings">
                <h3>Key Findings</h3>
                <ul>
                    ${report.findings.map(finding => `<li>${finding}</li>`).join('')}
                </ul>
            </div>
            
            <div class="report-recommendations">
                <h3>Recommendations</h3>
                <ul>
                    ${report.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
            </div>
            
            <div class="report-details">
                <div class="detail-grid">
                    <div class="detail-item">
                        <label>Category:</label>
                        <span>${report.category.replace('-', ' ')}</span>
                    </div>
                    <div class="detail-item">
                        <label>Priority:</label>
                        <span class="priority-${report.priority}">${capitalizeFirst(report.priority)}</span>
                    </div>
                    <div class="detail-item">
                        <label>Target Audience:</label>
                        <span>${report.targetAudience.map(a => capitalizeFirst(a)).join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <label>Downloads:</label>
                        <span>${report.downloadCount}</span>
                    </div>
                </div>
            </div>
            
            <div class="report-attachments">
                <h3>Attachments</h3>
                <div class="attachments-list">
                    ${report.attachments.map(attachment => `
                        <div class="attachment-item">
                            <span class="attachment-name">${attachment}</span>
                            <button class="attachment-download" onclick="downloadAttachment('${reportId}', '${attachment}')">Download</button>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="report-actions">
                <button class="report-btn primary" onclick="downloadResearchReport('${reportId}')">Download Full Report</button>
                <button class="report-btn secondary" onclick="shareResearchReport('${reportId}')">Share with Stakeholders</button>
                <button class="report-btn" onclick="citationInfo('${reportId}')">Citation Info</button>
            </div>
        </div>
    `;
    
    // Scroll to report display
    reportDisplay.scrollIntoView({ behavior: 'smooth' });
}

function createNewReport() {
    const reportDisplay = document.getElementById('reportDisplay');
    if (!reportDisplay) return;
    
    // Show the report display area
    reportDisplay.style.display = 'block';
    
    reportDisplay.innerHTML = `
        <div class="create-report-form">
            <div class="form-header">
                <h2>Create New Research Report</h2>
                <button class="close-report-btn" onclick="closeReportDisplay()" style="float: right; background: #dc2626; color: white; border: none; padding: 8px 12px; border-radius: 3px; cursor: pointer; font-size: 16px; font-weight: bold;">×</button>
            </div>
            
            <form class="report-form" style="clear: both; margin-top: 20px;">
                <div class="form-group">
                    <label for="reportTitle">Report Title *</label>
                    <input type="text" id="reportTitle" placeholder="Enter report title..." required>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="reportCategory">Category *</label>
                        <select id="reportCategory" required>
                            <option value="">Select category...</option>
                            <option value="depletion-analysis">Depletion Analysis</option>
                            <option value="recharge-study">Recharge Study</option>
                            <option value="ml-prediction">ML Prediction</option>
                            <option value="economic-impact">Economic Impact</option>
                            <option value="policy-analysis">Policy Analysis</option>
                            <option value="seasonal-study">Seasonal Study</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="reportPriority">Priority *</label>
                        <select id="reportPriority" required>
                            <option value="">Select priority...</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="reportSummary">Executive Summary *</label>
                    <textarea id="reportSummary" placeholder="Brief summary of your research..." rows="4" required></textarea>
                </div>
                
                <div class="form-group">
                    <label for="reportFindings">Key Findings *</label>
                    <textarea id="reportFindings" placeholder="List your key findings (one per line)..." rows="6" required></textarea>
                </div>
                
                <div class="form-group">
                    <label for="reportRecommendations">Recommendations *</label>
                    <textarea id="reportRecommendations" placeholder="List your recommendations (one per line)..." rows="6" required></textarea>
                </div>
                
                <div class="form-group">
                    <label>Target Audience *</label>
                    <div class="audience-options">
                        <label class="checkbox-option">
                            <input type="checkbox" value="policymaker" name="audience">
                            Policy Makers
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="planner" name="audience">
                            Planners
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="researcher" name="audience">
                            Researchers
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="farmer" name="audience">
                            Farmers
                        </label>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="reportFiles">Attachments</label>
                    <input type="file" id="reportFiles" multiple accept=".pdf,.doc,.docx,.xls,.xlsx">
                    <small>Upload supporting documents (PDF, Word, Excel)</small>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn primary" onclick="saveReport()">Save as Draft</button>
                    <button type="button" class="btn secondary" onclick="publishReport()">Publish Report</button>
                    <button type="button" class="btn" onclick="previewReport()">Preview</button>
                </div>
            </form>
        </div>
    `;
    
    // Scroll to form
    reportDisplay.scrollIntoView({ behavior: 'smooth' });
}

function shareResearchReport(reportId) {
    const report = ResearchReports.find(r => r.id === reportId);
    if (!report) return;
    
    // Show sharing modal
    const modal = document.getElementById('notificationModal');
    const modalBody = document.getElementById('notificationList');
    
    if (modal && modalBody) {
        modalBody.innerHTML = `
            <div class="share-report-form">
                <h4>Share Research Report</h4>
                <p><strong>${report.title}</strong></p>
                
                <div class="share-options">
                    <h5>Select Recipients:</h5>
                    <div class="recipient-options">
                        <label class="checkbox-option">
                            <input type="checkbox" value="policymakers">
                            All Policy Makers
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="planners">
                            Infrastructure Planners
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="researchers">
                            Research Community
                        </label>
                        <label class="checkbox-option">
                            <input type="checkbox" value="specific">
                            Specific Recipients
                        </label>
                    </div>
                </div>
                
                <div class="share-message">
                    <label for="shareMessage">Message (Optional):</label>
                    <textarea id="shareMessage" placeholder="Add a message for recipients..."></textarea>
                </div>
                
                <div class="share-actions">
                    <button class="btn primary" onclick="sendReport('${reportId}')">Send Report</button>
                    <button class="btn secondary" onclick="generateShareLink('${reportId}')">Generate Link</button>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
    }
}

// Chart Initialization
function initializeCharts() {
    const chartDisplays = document.querySelectorAll('.chart-display');
    chartDisplays.forEach(chart => {
        const chartType = chart.dataset.chartType;
        
        // Add visual elements based on chart type
        switch (chartType) {
            case 'line':
                addLineChart(chart);
                break;
            case 'bar':
                addBarChart(chart);
                break;
            case 'scatter':
                addScatterChart(chart);
                break;
            case 'map':
                addMapVisualization(chart);
                break;
            case 'heatmap':
                addHeatmapChart(chart);
                break;
            case 'radar':
                addRadarChart(chart);
                break;
            case 'gauge':
                addGaugeChart(chart);
                break;
            default:
                addGenericChart(chart);
        }
    });
}

function addLineChart(container) {
    container.innerHTML = `
        <div class="line-chart">
            <svg width="100%" height="200" viewBox="0 0 400 200">
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style="stop-color:#2563eb;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:1" />
                    </linearGradient>
                </defs>
                <polyline points="20,180 60,140 100,160 140,120 180,100 220,130 260,90 300,110 340,80 380,70" 
                         fill="none" stroke="url(#lineGradient)" stroke-width="3"/>
                <circle cx="380" cy="70" r="4" fill="#2563eb"/>
                <text x="390" y="75" font-size="12" fill="#666">Current</text>
            </svg>
        </div>
    `;
}

function addBarChart(container) {
    const bars = [];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
    
    for (let i = 0; i < 7; i++) {
        const height = Math.random() * 150 + 20;
        const x = i * 50 + 30;
        bars.push(`
            <rect x="${x}" y="${200 - height}" width="30" height="${height}" 
                  fill="#2563eb" opacity="${0.7 + Math.random() * 0.3}"/>
            <text x="${x + 15}" y="${200 - height - 5}" text-anchor="middle" 
                  font-size="10" fill="#666">${Math.round(height/10)}m</text>
            <text x="${x + 15}" y="190" text-anchor="middle" 
                  font-size="10" fill="#666">${labels[i]}</text>
        `);
    }
    
    container.innerHTML = `
        <div class="bar-chart">
            <svg width="100%" height="200" viewBox="0 0 400 200">
                ${bars.join('')}
            </svg>
        </div>
    `;
}

function addScatterChart(container) {
    const points = [];
    for (let i = 0; i < 25; i++) {
        const x = Math.random() * 360 + 20;
        const y = Math.random() * 160 + 20;
        const size = Math.random() * 6 + 2;
        points.push(`<circle cx="${x}" cy="${y}" r="${size}" fill="#2563eb" opacity="0.7"/>`);
    }
    
    container.innerHTML = `
        <div class="scatter-chart">
            <svg width="100%" height="200" viewBox="0 0 400 200">
                ${points.join('')}
                <text x="200" y="15" text-anchor="middle" font-size="12" fill="#666">Data Correlation Analysis</text>
            </svg>
        </div>
    `;
}

function addHeatmapChart(container) {
    const cells = [];
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 12; j++) {
            const intensity = Math.random();
            const color = intensity > 0.7 ? '#dc2626' : intensity > 0.4 ? '#f59e0b' : '#16a34a';
            cells.push(`<rect x="${j*30}" y="${i*20}" width="28" height="18" fill="${color}" opacity="0.8"/>`);
        }
    }
    
    container.innerHTML = `
        <div class="heatmap-chart">
            <svg width="100%" height="200" viewBox="0 0 360 160">
                ${cells.join('')}
            </svg>
        </div>
    `;
}

function addRadarChart(container) {
    container.innerHTML = `
        <div class="radar-chart">
            <svg width="100%" height="200" viewBox="0 0 200 200">
                <g transform="translate(100,100)">
                    <circle cx="0" cy="0" r="80" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <circle cx="0" cy="0" r="60" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <circle cx="0" cy="0" r="40" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <circle cx="0" cy="0" r="20" fill="none" stroke="#e5e7eb" stroke-width="1"/>
                    <polygon points="0,-70 60,35 -60,35" fill="#2563eb" opacity="0.3" stroke="#2563eb" stroke-width="2"/>
                </g>
            </svg>
        </div>
    `;
}

function addGaugeChart(container) {
    container.innerHTML = `
        <div class="gauge-chart">
            <svg width="100%" height="200" viewBox="0 0 200 120">
                <defs>
                    <linearGradient id="gaugeGradient">
                        <stop offset="0%" stop-color="#dc2626"/>
                        <stop offset="50%" stop-color="#f59e0b"/>
                        <stop offset="100%" stop-color="#16a34a"/>
                    </linearGradient>
                </defs>
                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#gaugeGradient)" stroke-width="10"/>
                <line x1="100" y1="100" x2="140" y2="60" stroke="#2563eb" stroke-width="4"/>
                <circle cx="100" cy="100" r="5" fill="#2563eb"/>
                <text x="100" y="115" text-anchor="middle" font-size="12" fill="#666">68%</text>
            </svg>
        </div>
    `;
}

function addMapVisualization(container) {
    container.innerHTML = `
        <div class="map-visualization">
            <svg width="100%" height="200" viewBox="0 0 400 200">
                <!-- Simplified India states -->
                <path d="M80 40 L120 40 L120 80 L80 80 Z" fill="#ff4757" opacity="0.8"/>
                <text x="100" y="65" text-anchor="middle" font-size="10" fill="white">RJ</text>
                
                <path d="M120 40 L160 40 L160 80 L120 80 Z" fill="#ffa502" opacity="0.8"/>
                <text x="140" y="65" text-anchor="middle" font-size="10" fill="white">MH</text>
                
                <path d="M160 40 L200 40 L200 80 L160 80 Z" fill="#2ed573" opacity="0.8"/>
                <text x="180" y="65" text-anchor="middle" font-size="10" fill="white">GJ</text>
                
                <path d="M120 80 L160 80 L160 120 L120 120 Z" fill="#5352ed" opacity="0.8"/>
                <text x="140" y="105" text-anchor="middle" font-size="10" fill="white">KA</text>
            </svg>
        </div>
    `;
}

function addGenericChart(container) {
    container.innerHTML = `
        <div class="generic-chart">
            <div class="chart-placeholder">
                <div class="chart-icon">📊</div>
                <p>Chart visualization will appear here</p>
                <div class="chart-animation">
                    <div class="data-point"></div>
                    <div class="data-point"></div>
                    <div class="data-point"></div>
                </div>
            </div>
        </div>
    `;
}

// Map Display Updates
function updateMapDisplay() {
    const stateFilter = document.getElementById('stateFilter')?.value || 'all';
    const layerFilter = document.getElementById('layerFilter')?.value || 'waterlevel';
    
    const indiaMapSvg = document.getElementById('indiaMapSvg');
    if (!indiaMapSvg) return;
    
    // Simulate map update based on filters
    indiaMapSvg.innerHTML = `
        <svg width="100%" height="400" viewBox="0 0 600 400">
            <!-- Enhanced India map with detailed states -->
            <defs>
                <filter id="shadow">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
            
            <!-- Rajasthan -->
            <path d="M100 80 L180 80 L180 160 L100 160 Z" fill="${getStateColor('rajasthan', layerFilter)}" 
                  opacity="0.8" class="state-region" filter="url(#shadow)"/>
            <text x="140" y="125" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Rajasthan</text>
            
            <!-- Maharashtra -->
            <path d="M180 120 L260 120 L260 200 L180 200 Z" fill="${getStateColor('maharashtra', layerFilter)}" 
                  opacity="0.8" class="state-region" filter="url(#shadow)"/>
            <text x="220" y="165" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Maharashtra</text>
            
            <!-- Gujarat -->
            <path d="M100 160 L180 160 L180 240 L100 240 Z" fill="${getStateColor('gujarat', layerFilter)}" 
                  opacity="0.8" class="state-region" filter="url(#shadow)"/>
            <text x="140" y="205" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Gujarat</text>
            
            <!-- Karnataka -->
            <path d="M260 200 L340 200 L340 280 L260 280 Z" fill="${getStateColor('karnataka', layerFilter)}" 
                  opacity="0.8" class="state-region" filter="url(#shadow)"/>
            <text x="300" y="245" text-anchor="middle" font-size="14" font-weight="bold" fill="white">Karnataka</text>
            
            ${layerFilter === 'waterlevel' ? generateWaterLevelMarkers() : ''}
            ${layerFilter === 'alerts' ? generateAlertMarkers() : ''}
            ${layerFilter === 'quality' ? generateQualityMarkers() : ''}
            ${layerFilter === 'trend' ? generateTrendMarkers() : ''}
            
            <!-- Legend -->
            <g transform="translate(400, 80)">
                <rect x="0" y="0" width="160" height="120" fill="white" stroke="#ccc" rx="5"/>
                <text x="80" y="20" text-anchor="middle" font-weight="bold" font-size="12">Legend</text>
                ${generateLegend(layerFilter)}
            </g>
        </svg>
    `;
}

function getStateColor(state, layer) {
    const colors = {
        waterlevel: {
            rajasthan: '#dc2626',      // Critical
            maharashtra: '#f59e0b',    // Warning
            gujarat: '#16a34a',        // Normal
            karnataka: '#2563eb'       // Good
        },
        quality: {
            rajasthan: '#f59e0b',      // Fair
            maharashtra: '#16a34a',    // Good
            gujarat: '#16a34a',        // Good
            karnataka: '#2563eb'       // Excellent
        },
        alerts: {
            rajasthan: '#dc2626',      // High alerts
            maharashtra: '#f59e0b',    // Medium alerts
            gujarat: '#16a34a',        // Low alerts
            karnataka: '#6b7280'       // No alerts
        },
        trend: {
            rajasthan: '#dc2626',      // Declining
            maharashtra: '#f59e0b',    // Stable
            gujarat: '#16a34a',        // Improving
            karnataka: '#2563eb'       // Strong improvement
        }
    };
    
    return colors[layer]?.[state] || '#6b7280';
}

function generateWaterLevelMarkers() {
    return `
        <circle cx="140" cy="100" r="8" fill="#fff" stroke="#dc2626" stroke-width="3" class="level-marker critical"/>
        <text x="140" y="105" text-anchor="middle" font-size="8" fill="#dc2626" font-weight="bold">15m</text>
        
        <circle cx="220" cy="140" r="8" fill="#fff" stroke="#f59e0b" stroke-width="3" class="level-marker warning"/>
        <text x="220" y="145" text-anchor="middle" font-size="8" fill="#f59e0b" font-weight="bold">32m</text>
        
        <circle cx="140" cy="180" r="8" fill="#fff" stroke="#16a34a" stroke-width="3" class="level-marker normal"/>
        <text x="140" y="185" text-anchor="middle" font-size="8" fill="#16a34a" font-weight="bold">45m</text>
        
        <circle cx="300" cy="220" r="8" fill="#fff" stroke="#2563eb" stroke-width="3" class="level-marker normal"/>
        <text x="300" y="225" text-anchor="middle" font-size="8" fill="#2563eb" font-weight="bold">52m</text>
    `;
}

function generateAlertMarkers() {
    return `
        <g class="alert-markers">
            <polygon points="140,95 145,105 135,105" fill="#dc2626" class="alert-marker"/>
            <circle cx="140" cy="95" r="2" fill="#fff"/>
            
            <polygon points="220,135 225,145 215,145" fill="#f59e0b" class="alert-marker"/>
            <circle cx="220" cy="135" r="2" fill="#fff"/>
            
            <polygon points="300,215 305,225 295,225" fill="#f59e0b" class="alert-marker"/>
            <circle cx="300" cy="215" r="2" fill="#fff"/>
        </g>
    `;
}

function generateQualityMarkers() {
    return `
        <g class="quality-markers">
            <rect x="135" y="95" width="10" height="10" fill="#f59e0b" rx="2"/>
            <text x="140" y="102" text-anchor="middle" font-size="6" fill="white">F</text>
            
            <rect x="215" y="135" width="10" height="10" fill="#16a34a" rx="2"/>
            <text x="220" y="142" text-anchor="middle" font-size="6" fill="white">G</text>
            
            <rect x="135" y="175" width="10" height="10" fill="#16a34a" rx="2"/>
            <text x="140" y="182" text-anchor="middle" font-size="6" fill="white">G</text>
            
            <rect x="295" y="215" width="10" height="10" fill="#2563eb" rx="2"/>
            <text x="300" y="222" text-anchor="middle" font-size="6" fill="white">E</text>
        </g>
    `;
}

function generateTrendMarkers() {
    return `
        <g class="trend-markers">
            <path d="M135 100 L145 95" stroke="#dc2626" stroke-width="3" marker-end="url(#arrowDown)"/>
            <path d="M215 140 L225 140" stroke="#f59e0b" stroke-width="3"/>
            <path d="M135 180 L145 175" stroke="#16a34a" stroke-width="3" marker-end="url(#arrowUp)"/>
            <path d="M295 220 L305 215" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowUp)"/>
        </g>
        
        <defs>
            <marker id="arrowUp" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#16a34a"/>
            </marker>
            <marker id="arrowDown" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#dc2626"/>
            </marker>
        </defs>
    `;
}

function generateLegend(layer) {
    const legends = {
        waterlevel: `
            <circle cx="20" cy="35" r="6" fill="#dc2626"/>
            <text x="35" y="40" font-size="10">Critical (<20m)</text>
            <circle cx="20" cy="50" r="6" fill="#f59e0b"/>
            <text x="35" y="55" font-size="10">Warning (20-40m)</text>
            <circle cx="20" cy="65" r="6" fill="#16a34a"/>
            <text x="35" y="70" font-size="10">Normal (>40m)</text>
            <circle cx="20" cy="80" r="6" fill="#2563eb"/>
            <text x="35" y="85" font-size="10">Excellent (>50m)</text>
        `,
        quality: `
            <rect x="15" y="30" width="10" height="10" fill="#f59e0b"/>
            <text x="35" y="40" font-size="10">Fair</text>
            <rect x="15" y="45" width="10" height="10" fill="#16a34a"/>
            <text x="35" y="55" font-size="10">Good</text>
            <rect x="15" y="60" width="10" height="10" fill="#2563eb"/>
            <text x="35" y="70" font-size="10">Excellent</text>
        `,
        alerts: `
            <polygon points="20,35 25,45 15,45" fill="#dc2626"/>
            <text x="35" y="42" font-size="10">High Risk</text>
            <polygon points="20,50 25,60 15,60" fill="#f59e0b"/>
            <text x="35" y="57" font-size="10">Medium Risk</text>
            <polygon points="20,65 25,75 15,75" fill="#16a34a"/>
            <text x="35" y="72" font-size="10">Low Risk</text>
        `,
        trend: `
            <path d="M15 40 L25 35" stroke="#dc2626" stroke-width="2"/>
            <text x="35" y="40" font-size="10">Declining</text>
            <path d="M15 55 L25 55" stroke="#f59e0b" stroke-width="2"/>
            <text x="35" y="57" font-size="10">Stable</text>
            <path d="M15 70 L25 65" stroke="#16a34a" stroke-width="2"/>
            <text x="35" y="72" font-size="10">Improving</text>
        `
    };
    
    return legends[layer] || '';
}

// Data Refresh Functions
function refreshAllData() {
    showToast('Refreshing data...', 'info');
    
    // Simulate data refresh with loading animation
    const refreshBtn = document.getElementById('refreshData');
    if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.innerHTML = '<span class="refresh-icon spinning"></span> Refreshing...';
    }
    
    setTimeout(() => {
        if (AppState.currentSection === 'dashboard') {
            loadDashboardContent();
            loadLocationDetails();
        } else if (AppState.currentSection === 'monitoring') {
            loadMonitoringData();
        } else if (AppState.currentSection === 'analytics') {
            loadAnalyticsData();
        } else if (AppState.currentSection === 'alerts') {
            loadAlertsData();
        }
        
        updateMapDisplay();
        updateNotificationCount();
        
        if (refreshBtn) {
            refreshBtn.disabled = false;
            refreshBtn.innerHTML = '<span class="refresh-icon"></span> Refresh';
        }
        
        showToast('Data refreshed successfully', 'success');
    }, 1500);
}

function startAutoRefresh() {
    stopAutoRefresh(); // Clear any existing interval
    
    AppState.refreshInterval = setInterval(() => {
        if (AppState.isOnline && AppState.currentRole) {
            // Simulate real-time updates
            updateWaterLevels();
            updateNotificationCount();
            
            // Full refresh every 5 minutes
            const now = new Date();
            if (now.getMinutes() % 5 === 0 && now.getSeconds() < 30) {
                refreshAllData();
            }
        }
    }, 30000); // Check every 30 seconds
}

function stopAutoRefresh() {
    if (AppState.refreshInterval) {
        clearInterval(AppState.refreshInterval);
        AppState.refreshInterval = null;
    }
}

function updateWaterLevels() {
    // Simulate real-time water level updates
    const monitoringCards = document.querySelectorAll('.monitoring-card');
    monitoringCards.forEach(card => {
        const valueElement = card.querySelector('.water-level-value');
        if (valueElement) {
            const currentValue = parseFloat(valueElement.textContent);
            const variation = (Math.random() - 0.5) * 0.2; // ±0.1m variation
            const newValue = Math.max(0, currentValue + variation);
            valueElement.textContent = newValue.toFixed(1) + 'm';
        }
    });
}

// Notification System
function updateNotificationCount() {
    const notificationBadge = document.getElementById('notificationBadge');
    if (notificationBadge) {
        const count = Math.floor(Math.random() * 5) + 1;
        notificationBadge.textContent = count;
    }
}

function showNotifications() {
    const modal = document.getElementById('notificationModal');
    const notificationList = document.getElementById('notificationList');
    
    if (modal && notificationList) {
        const notifications = [
            {
                type: 'critical',
                title: 'Water Level Alert',
                message: 'Critical water level detected in 3 stations',
                time: '2 minutes ago'
            },
            {
                type: 'info',
                title: 'New Research Report',
                message: 'Dr. Sharma published monsoon impact analysis',
                time: '1 hour ago'
            },
            {
                type: 'warning',
                title: 'System Maintenance',
                message: 'Scheduled maintenance tonight 11 PM - 1 AM',
                time: '3 hours ago'
            }
        ];
        
        notificationList.innerHTML = notifications.map(notif => `
            <div class="notification-item ${notif.type}">
                <div class="notification-icon">${getNotificationIcon(notif.type)}</div>
                <div class="notification-content">
                    <h4>${notif.title}</h4>
                    <p>${notif.message}</p>
                    <span class="notification-time">${notif.time}</span>
                </div>
            </div>
        `).join('');
        
        modal.classList.add('show');
    }
}

function getNotificationIcon(type) {
    const icons = {
        critical: '🚨',
        warning: '⚠️',
        info: 'ℹ️',
        success: '✅'
    };
    return icons[type] || 'ℹ️';
}

function closeModal() {
    const modal = document.getElementById('notificationModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Alert Action Handlers
function handleAlertAction(alertId, action) {
    const alert = AlertsData.find(a => a.id == alertId);
    if (!alert) return;
    
    switch(action) {
        case 'acknowledge':
            showToast(`Alert acknowledged: ${alert.title}`, 'success');
            break;
        case 'escalate':
            showToast(`Alert escalated to higher authorities`, 'info');
            break;
        case 'monitor':
            showToast(`Added to monitoring list`, 'info');
            break;
        case 'dismiss':
            showToast(`Alert dismissed`, 'info');
            break;
        case 'view-report':
            // Find and view the related report
            const report = ResearchReports.find(r => r.title.toLowerCase().includes('depletion'));
            if (report) {
                switchSection('reports');
                setTimeout(() => viewResearchReport(report.id), 500);
            }
            break;
        case 'share':
            showToast(`Alert shared with team`, 'success');
            break;
        case 'repair':
            showToast(`Repair team notified`, 'success');
            break;
        default:
            showToast(`Action ${action} completed`, 'info');
    }
}

// Report Action Handlers
function downloadReport(reportType) {
    showToast(`Downloading ${reportType} report...`, 'info');
    
    // Simulate download
    setTimeout(() => {
        showToast('Report downloaded successfully', 'success');
    }, 1000);
}

function shareReport(reportType) {
    showToast(`Share options for ${reportType} report`, 'info');
    
    // In a real app, this would open a sharing modal
    setTimeout(() => {
        showToast('Report shared with stakeholders', 'success');
    }, 500);
}

function printReport(reportType) {
    showToast('Preparing report for printing...', 'info');
    
    // Simulate print preparation
    setTimeout(() => {
        window.print();
    }, 500);
}

function downloadResearchReport(reportId) {
    const report = ResearchReports.find(r => r.id === reportId);
    if (!report) return;
    
    showToast(`Downloading: ${report.title}`, 'info');
    
    // Simulate download
    setTimeout(() => {
        // Increment download count
        report.downloadCount++;
        showToast('Research report downloaded successfully', 'success');
        
        // Update display if currently viewing
        const downloadElements = document.querySelectorAll('.download-count');
        downloadElements.forEach(el => {
            if (el.textContent.includes('Downloads:')) {
                el.textContent = `Downloads: ${report.downloadCount}`;
            }
        });
    }, 1000);
}

function downloadAttachment(reportId, attachmentName) {
    showToast(`Downloading attachment: ${attachmentName}`, 'info');
    
    setTimeout(() => {
        showToast('Attachment downloaded successfully', 'success');
    }, 800);
}

function citationInfo(reportId) {
    const report = ResearchReports.find(r => r.id === reportId);
    if (!report) return;
    
    const modal = document.getElementById('notificationModal');
    const modalBody = document.getElementById('notificationList');
    
    if (modal && modalBody) {
        modalBody.innerHTML = `
            <div class="citation-info">
                <h4>Citation Information</h4>
                <div class="citation-formats">
                    <div class="citation-format">
                        <label>APA Style:</label>
                        <p>${report.author.split(' ')[1]}, ${report.author.split(' ')[0].charAt(0)}. (${new Date(report.date).getFullYear()}). ${report.title}. Groundwater Research Initiative.</p>
                    </div>
                    <div class="citation-format">
                        <label>IEEE Style:</label>
                        <p>${report.author}, "${report.title}," Groundwater Research Initiative, ${new Date(report.date).toLocaleDateString()}, ${report.id}.</p>
                    </div>
                    <div class="citation-format">
                        <label>MLA Style:</label>
                        <p>${report.author}. "${report.title}." Groundwater Research Initiative, ${new Date(report.date).getDate()} ${new Date(report.date).toLocaleString('default', { month: 'long' })} ${new Date(report.date).getFullYear()}.</p>
                    </div>
                </div>
                <div class="citation-actions">
                    <button class="btn secondary" onclick="copyCitation()">Copy Citation</button>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
    }
}

function sendReport(reportId) {
    showToast('Sending research report to selected recipients...', 'info');
    
    setTimeout(() => {
        showToast('Research report shared successfully', 'success');
        closeModal();
    }, 1500);
}

function generateShareLink(reportId) {
    const shareLink = `https://groundwater-system.gov.in/reports/${reportId}`;
    
    // Copy to clipboard if available
    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareLink).then(() => {
            showToast('Share link copied to clipboard', 'success');
        });
    } else {
        showToast(`Share link: ${shareLink}`, 'info');
    }
}

function saveReport() {
    const title = document.getElementById('reportTitle')?.value;
    const category = document.getElementById('reportCategory')?.value;
    
    if (!title || !category) {
        showToast('Please fill in required fields', 'error');
        return;
    }
    
    showToast('Report saved as draft', 'success');
    
    // Simulate saving
    setTimeout(() => {
        showToast('Draft saved successfully', 'success');
    }, 1000);
}

function publishReport() {
    const title = document.getElementById('reportTitle')?.value;
    const category = document.getElementById('reportCategory')?.value;
    const summary = document.getElementById('reportSummary')?.value;
    
    if (!title || !category || !summary) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    showToast('Publishing report...', 'info');
    
    // Simulate publishing
    setTimeout(() => {
        showToast('Report published successfully!', 'success');
        
        // Add to ResearchReports array
        const newReport = {
            id: `RPT${String(ResearchReports.length + 1).padStart(3, '0')}`,
            title: title,
            author: 'Current User',
            date: new Date().toISOString().split('T')[0],
            status: 'published',
            summary: summary,
            findings: [],
            recommendations: [],
            targetAudience: [],
            category: category,
            priority: 'medium',
            downloadCount: 0,
            attachments: []
        };
        
        ResearchReports.push(newReport);
        
        // Refresh reports view
        loadReportsData();
    }, 2000);
}

function previewReport() {
    const title = document.getElementById('reportTitle')?.value || 'Untitled Report';
    const summary = document.getElementById('reportSummary')?.value || 'No summary provided';
    
    const reportDisplay = document.getElementById('reportDisplay');
    if (reportDisplay) {
        reportDisplay.innerHTML = `
            <div class="report-preview">
                <div class="preview-header">
                    <h2>Preview: ${title}</h2>
                    <p class="preview-note">This is a preview of your report</p>
                    <button class="close-report-btn" onclick="closeReportDisplay()" style="float: right; background: #dc2626; color: white; border: none; padding: 8px 12px; border-radius: 3px; cursor: pointer; font-size: 16px; font-weight: bold;">×</button>
                </div>
                <div class="preview-content">
                    <h3>Executive Summary</h3>
                    <p>${summary}</p>
                    
                    <div class="preview-placeholder">
                        <p><em>Additional content will be displayed based on your inputs...</em></p>
                    </div>
                </div>
                <div class="preview-actions">
                    <button class="btn" onclick="createNewReport()">Back to Edit</button>
                </div>
            </div>
        `;
    }
}

// Data Export Functions
function exportData(format) {
    showToast(`Preparing ${format.toUpperCase()} export...`, 'info');
    
    // Simulate export preparation
    setTimeout(() => {
        const dateRange = document.querySelector('input[name="dateRange"]:checked')?.value || '7d';
        const fileName = `groundwater_data_${dateRange}_${Date.now()}.${format}`;
        
        showToast(`Export ready: ${fileName}`, 'success');
        
        // In a real application, this would trigger actual file download
        // For demo purposes, we'll just show a success message
        setTimeout(() => {
            showToast('Data exported successfully', 'success');
        }, 1000);
    }, 1500);
}

// Utility Functions
function showElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.style.display = 'block';
    }
}

function hideElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.style.display = 'none';
    }
}

function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✗',
        warning: '⚠',
        info: 'i'
    };
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${icons[type] || 'i'}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function checkOnlineStatus() {
    AppState.isOnline = navigator.onLine;
    if (!AppState.isOnline) {
        const offlineIndicator = document.getElementById('offlineIndicator');
        if (offlineIndicator) {
            offlineIndicator.classList.add('show');
        }
    }
}

function loadStoredData() {
    // In a real application, this would load data from localStorage
    // For this demo, we'll just initialize with default values
    console.log('Loading stored user preferences...');
}

// Copy to clipboard utility
function copyCitation() {
    const citationText = document.querySelector('.citation-format p').textContent;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(citationText).then(() => {
            showToast('Citation copied to clipboard', 'success');
        });
    } else {
        showToast('Citation text selected for manual copy', 'info');
    }
}

// Advanced Analytics Functions
function runCorrelationAnalysis() {
    showToast('Running correlation analysis...', 'info');
    
    setTimeout(() => {
        showToast('Correlation analysis completed', 'success');
        // Update analytics content with results
    }, 2000);
}

function generateMLPredictions() {
    showToast('Generating ML predictions...', 'info');
    
    setTimeout(() => {
        showToast('Predictions generated successfully', 'success');
        // Update analytics content with predictions
    }, 3000);
}

// Farmer-specific Functions
function scheduleIrrigation(day, action) {
    showToast(`Irrigation ${action} scheduled for ${day}`, 'success');
}

function getCropAdvice(crop) {
    const advice = {
        rice: 'Current conditions favorable for rice cultivation. Maintain water levels.',
        wheat: 'Monitor soil moisture closely. Consider supplemental irrigation.',
        cotton: 'Water stress detected. Not recommended for planting.'
    };
    
    showToast(advice[crop] || 'Crop advice not available', 'info');
}

// Policy Maker Functions
function allocateResources(region, amount) {
    showToast(`₹${amount} allocated for groundwater projects in ${region}`, 'success');
}

function viewPolicyCompliance(state) {
    showToast(`Loading policy compliance data for ${state}...`, 'info');
    
    setTimeout(() => {
        switchSection('analytics');
        showToast('Policy compliance data loaded', 'success');
    }, 1000);
}

// Planner Functions
function createInfrastructureProject(type, location) {
    showToast(`New ${type} project created for ${location}`, 'success');
}

function updateProjectTimeline(projectId, status) {
    showToast(`Project ${projectId} status updated to: ${status}`, 'success');
}

// Researcher Functions
function downloadDataset(datasetType) {
    showToast(`Preparing ${datasetType} dataset download...`, 'info');
    
    setTimeout(() => {
        showToast('Dataset ready for download', 'success');
    }, 2000);
}

function runAnomalyDetection() {
    showToast('Running anomaly detection algorithm...', 'info');
    
    setTimeout(() => {
        showToast('Anomalies detected in 3 stations', 'warning');
    }, 2500);
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    showToast('An error occurred. Please refresh the page if issues persist.', 'error');
});

// Performance Monitoring
function logPerformance(action, duration) {
    console.log(`Performance: ${action} took ${duration}ms`);
}

// Accessibility Features
function increaseTextSize() {
    document.body.style.fontSize = '18px';
    showToast('Text size increased', 'info');
}

function decreaseTextSize() {
    document.body.style.fontSize = '16px';
    showToast('Text size decreased', 'info');
}

function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    showToast('High contrast mode toggled', 'info');
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // ESC key closes modals
    if (e.key === 'Escape') {
        closeModal();
    }
    
    // Ctrl+R refreshes data
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        refreshAllData();
    }
    
    // Tab navigation for sections
    if (e.altKey && e.key >= '1' && e.key <= '5') {
        const sections = ['dashboard', 'monitoring', 'analytics', 'alerts', 'reports'];
        const sectionIndex = parseInt(e.key) - 1;
        if (sections[sectionIndex]) {
            switchSection(sections[sectionIndex]);
        }
    }
});

// Touch/Mobile Support
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could trigger refresh
            if (diff > 100) {
                refreshAllData();
            }
        } else {
            // Swipe down - could trigger navigation
        }
    }
}

// Chatbot Help QA Data
const HelpQA = {
    farmer: [
        { q: 'What is DWLR data?', a: 'DWLR (Digital Water Level Recorder) dataset records groundwater levels automatically at regular intervals.' },
        { q: 'How can DWLR help farmers?', a: 'It helps farmers monitor groundwater availability, decide irrigation schedules, and avoid over-pumping.' },
        { q: 'How often is DWLR data collected?', a: 'DWLR devices typically record data hourly, giving farmers near real-time groundwater status.' }
    ],
    policymaker: [
        { q: 'Why is DWLR important for policy makers?', a: 'It provides evidence-based data for groundwater governance, conservation, and regulatory decisions.' },
        { q: 'Can DWLR data support water allocation policies?', a: 'Yes, it shows aquifer stress levels, guiding fair allocation of groundwater resources.' },
        { q: 'How does DWLR ensure transparency?', a: 'By providing continuous, tamper-proof measurements accessible for public monitoring.' }
    ],
    researcher: [
        { q: 'How can researchers use DWLR datasets?', a: 'Researchers analyze DWLR datasets for groundwater trends, aquifer recharge, and climate impacts.' },
        { q: 'What is the format of DWLR data?', a: 'DWLR data usually comes as time-series with timestamped groundwater levels, often in CSV or database format.' },
        { q: 'Can DWLR data integrate with GIS?', a: 'Yes, DWLR datasets can be mapped with GIS for spatial analysis of groundwater changes.' }
    ],
    planner: [
        { q: 'How can planners use DWLR data?', a: 'Planners use DWLR data to design sustainable irrigation, urban supply, and drought management plans.' },
        { q: 'Does DWLR help in water budgeting?', a: 'Yes, DWLR datasets help planners balance demand with available groundwater storage.' },
        { q: 'Can DWLR data prevent water scarcity?', a: 'By enabling early warnings and data-driven planning, DWLR reduces the risk of future water crises.' }
    ]
};

// Chatbot Knowledge Base - Rule Based
const ChatbotRules = {
    // General responses
    greetings: {
        patterns: ['hello', 'hi', 'hey', 'greetings'],
        responses: [
            'Hello! How can I assist you with groundwater management today?',
            'Hi there! What would you like to know about groundwater monitoring?',
            'Greetings! I\'m here to help with your groundwater-related questions.'
        ]
    },
    thankyou: {
        patterns: ['thank', 'thanks', 'appreciate'],
        responses: [
            'You\'re welcome! Is there anything else you\'d like to know?',
            'Happy to help! Feel free to ask more questions.',
            'Glad I could assist! Let me know if you have other questions.'
        ]
    },
    
    // Role-specific knowledge bases
    farmer: {
        irrigation: {
            patterns: ['irrigation', 'water crops', 'when to water'],
            responses: [
                'Based on current groundwater levels, optimal irrigation times are early morning or late evening to reduce evaporation.',
                'You should check soil moisture before irrigating. The current recommendation is to water every 2-3 days.',
                'Consider drip irrigation for water efficiency. Current groundwater levels suggest moderate irrigation is sufficient.'
            ]
        },
        waterLevel: {
            patterns: ['water level', 'groundwater level', 'well level'],
            responses: [
                'Current groundwater levels in your area are at 65% of capacity, which is normal for this season.',
                'The latest readings show stable water levels in your region. No immediate concerns.',
                'Water levels are being monitored. You can check the dashboard for real-time updates.'
            ]
        },
        crops: {
            patterns: ['best crops', 'what to plant', 'crop suggestions'],
            responses: [
                'Based on current soil and water conditions, consider planting drought-resistant crops like millets or pulses.',
                'The following crops are well-suited for current groundwater levels: sorghum, chickpeas, and pearl millet.',
                'For optimal water usage, consider crop rotation with legumes to improve soil health.'
            ]
        }
    },
    
    policymaker: {
        regulations: {
            patterns: ['regulations', 'policies', 'water laws'],
            responses: [
                'Current groundwater policies emphasize sustainable extraction limits and community management.',
                'New regulations require water budgeting and monitoring for large-scale water users.',
                'Policy updates include incentives for water conservation and rainwater harvesting.'
            ]
        },
        data: {
            patterns: ['data', 'statistics', 'reports'],
            responses: [
                'The latest groundwater report shows a 12% improvement in water table levels in the northern region.',
                'Annual groundwater extraction data is available in the reports section of the dashboard.',
                'You can access real-time monitoring data and analytics in the reports section.'
            ]
        },
        conservation: {
            patterns: ['conservation', 'sustainability', 'water saving'],
            responses: [
                'Recommended conservation measures include promoting water-efficient irrigation and rainwater harvesting.',
                'Community awareness programs have shown a 20% reduction in water wastage in pilot areas.',
                'Consider implementing tiered water pricing to encourage conservation.'
            ]
        }
    },
    
    researcher: {
        analysis: {
            patterns: ['trends', 'analysis', 'research data'],
            responses: [
                'Recent analysis shows a 5% annual decline in groundwater levels in the southern region.',
                'Long-term data indicates seasonal variations in water table depth. Would you like to see the graphs?',
                'Our latest research highlights the impact of climate change on groundwater recharge patterns.'
            ]
        },
        methodology: {
            patterns: ['method', 'how to measure', 'data collection'],
            responses: [
                'We use automated DWLRs (Digital Water Level Recorders) for precise, continuous monitoring.',
                'Data is collected hourly from over 500 monitoring wells across the region.',
                'Our methodology includes satellite data validation and ground truthing for accuracy.'
            ]
        },
        collaboration: {
            patterns: ['collaborate', 'partnership', 'research'],
            responses: [
                'We welcome research collaborations. Please contact our team for data sharing agreements.',
                'You can access our open data portal for non-commercial research purposes.',
                'Let us know your research interests and we can discuss potential collaboration opportunities.'
            ]
        }
    },
    
    planner: {
        infrastructure: {
            patterns: ['infrastructure', 'water supply', 'projects'],
            responses: [
                'Current infrastructure projects focus on improving water distribution efficiency by 30%.',
                'The new pipeline project is expected to reduce water losses by 15% in urban areas.',
                'We recommend prioritizing maintenance of existing infrastructure before new developments.'
            ]
        },
        development: {
            patterns: ['development', 'urban planning', 'zoning'],
            responses: [
                'New developments must include rainwater harvesting and water recycling systems.',
                'The zoning plan designates water-sensitive areas with restricted development.',
                'Our water-sensitive urban design guidelines are available in the resources section.'
            ]
        },
        resources: {
            patterns: ['resources', 'funding', 'grants'],
            responses: [
                'Government grants are available for water conservation projects in rural areas.',
                'The Water Resources Development Fund provides low-interest loans for infrastructure projects.',
                'Check our funding opportunities page for current grant applications and deadlines.'
            ]
        }
    }
};

// Chatbot Functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatTrigger = document.getElementById('chatbot-trigger');
    const minimizeBtn = document.getElementById('minimize-chat');
    const closeBtn = document.getElementById('close-chat');
    const chatMessages = document.getElementById('chatbot-messages');
    const chatInput = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('send-message');
    let isChatOpen = false;

    // Toggle chat window
    function toggleChat() {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatbotWidget.classList.remove('hidden');
            chatTrigger.classList.add('hidden');
            chatInput.focus();
        } else {
            chatbotWidget.classList.add('hidden');
            chatTrigger.classList.remove('hidden');
        }
    }

    // Add a message to the chat
    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">${content}</div>
            <div class="message-time">${timeString}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Handle sending a message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message === '') return;
        
        // Add user message to chat
        addMessage(message, true);
        chatInput.value = '';
        
        // Simulate typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'chatbot-message bot';
        typingIndicator.id = 'typing-indicator';
        typingIndicator.innerHTML = `
            <div class="message-content">
                <span class="typing-dot">.</span>
                <span class="typing-dot">.</span>
                <span class="typing-dot">.</span>
            </div>
        `;
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate bot response after a delay
        setTimeout(() => {
            document.getElementById('typing-indicator')?.remove();
            const botResponse = getBotResponse(message);
            addMessage(botResponse);
        }, 1000 + Math.random() * 2000);
    }

    // Rule-based response logic for the chatbot
    function getBotResponse(message) {
        const msg = message.toLowerCase().trim();
        const currentRole = AppState.currentRole || 'farmer';
        
        // Check for greetings
        if (ChatbotRules.greetings.patterns.some(word => msg.includes(word))) {
            return getRandomResponse(ChatbotRules.greetings.responses);
        }
        
        // Check for thank you messages
        if (ChatbotRules.thankyou.patterns.some(word => msg.includes(word))) {
            return getRandomResponse(ChatbotRules.thankyou.responses);
        }
        
        // Check role-specific rules
        if (ChatbotRules[currentRole]) {
            for (const [category, rule] of Object.entries(ChatbotRules[currentRole])) {
                if (rule.patterns.some(pattern => msg.includes(pattern))) {
                    return getRandomResponse(rule.responses);
                }
            }
        }
        
        // Check for help command
        if (msg === 'help' || msg === '?' || msg.includes('what can you do')) {
            return getRoleBasedHelp(currentRole);
        }
        
        // Default response if no rules match
        return getDefaultResponse(currentRole);
    }
    
    // Get a random response from an array
    function getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Get role-based help message
    function getRoleBasedHelp(role) {
        const roleNames = {
            'farmer': 'Farmer',
            'policymaker': 'Policy Maker',
            'researcher': 'Researcher',
            'planner': 'Planner'
        };
        
        let helpText = `I'm your ${roleNames[role] || role} Assistant. Here's what I can help with:\n\n`;
        
        // Add role-specific help topics
        if (ChatbotRules[role]) {
            for (const [category, rule] of Object.entries(ChatbotRules[role])) {
                helpText += `• ${category.charAt(0).toUpperCase() + category.slice(1)}: `;
                helpText += `You can ask about ${rule.patterns.join(', ')}.\n`;
            }
        }
        
        // Add general help
        helpText += '\nTry asking a specific question or type a topic you\'re interested in.';
        return helpText;
    }

    // Event Listeners
    chatTrigger.addEventListener('click', toggleChat);
    minimizeBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);
    
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Close chat when clicking outside
    document.addEventListener('click', function(e) {
        if (isChatOpen && 
            !chatbotWidget.contains(e.target) && 
            !chatTrigger.contains(e.target) &&
            e.target !== chatTrigger) {
            toggleChat();
        }
    });

    // Add a message to the chat
    function addMessage(content, isUser = false, role = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                ${content}
            </div>
            <div class="message-time">${timeString}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Update role class if provided
        if (role) {
            messageDiv.classList.add(`role-${role}`);
        }
    }
    
    // Initialize with role-based welcome message
    function initializeChatbot() {
        const currentRole = AppState.currentRole || 'farmer';
        const welcomeMessages = {
            farmer: "🌱 Welcome, Farmer! I'm here to help with irrigation, crop planning, and water management. What would you like to know?",
            policymaker: "🏛️ Hello, Policy Maker! I can assist with water policies, regulations, and conservation strategies. How can I help?",
            researcher: "🔬 Greetings, Researcher! I provide access to groundwater data, analysis tools, and research resources. What would you like to explore?",
            planner: "📐 Welcome, Planner! I can help with infrastructure planning, resource allocation, and sustainable development. How can I assist you?"
        };
        
        console.log('Initializing chat for role:', currentRole);
        
        // Set role class on the chat widget
        const chatHeader = document.getElementById('chatbot-header');
        if (chatHeader) {
            chatHeader.className = 'chatbot-header';
            chatHeader.classList.add(`chatbot-header-${currentRole}`);
        }
        
        // Clear existing messages
        if (chatMessages) {
            chatMessages.innerHTML = '';
            
            // Add welcome message
            addMessage(welcomeMessages[currentRole] || welcomeMessages.farmer, false, currentRole);
            
            // Add suggested questions after a short delay
            setTimeout(() => {
                addSuggestedQuestions(currentRole);
            }, 500);
        }
    }
    
    // Add suggested questions based on role
    function addSuggestedQuestions(role) {
        console.log('Adding suggested questions for role:', role);
        const suggestions = {
            farmer: [
                { text: 'What is the current water level in my area?', category: 'waterLevel' },
                { text: 'When should I water my crops?', category: 'irrigation' },
                { text: 'What crops are best for the current season?', category: 'crops' }
            ],
            policymaker: [
                { text: 'What are the current water regulations?', category: 'regulations' },
                { text: 'Show me the latest groundwater data', category: 'data' },
                { text: 'What conservation measures are most effective?', category: 'conservation' }
            ],
            researcher: [
                { text: 'Show me groundwater trends', category: 'analysis' },
                { text: 'How is the data collected?', category: 'methodology' },
                { text: 'Can I access the raw data?', category: 'collaboration' }
            ],
            planner: [
                { text: 'What infrastructure projects are planned?', category: 'infrastructure' },
                { text: 'Show me water resource maps', category: 'development' },
                { text: 'What are the current water demands?', category: 'resources' }
            ]
        };
        
        // Clear any existing suggestions
        const existingSuggestions = document.querySelectorAll('.suggested-questions');
        existingSuggestions.forEach(el => el.remove());
        
        // Create new suggestions container
        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'suggested-questions';
        
        // Add title
        const title = document.createElement('p');
        title.textContent = 'Quick questions:';
        suggestionsContainer.appendChild(title);
        
        // Add buttons container
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'suggestion-buttons';
        
        // Add suggestion buttons
        const roleSuggestions = suggestions[role] || [];
        roleSuggestions.forEach(suggestion => {
            const button = document.createElement('button');
            button.className = 'suggestion-btn';
            button.textContent = suggestion.text;
            button.dataset.category = suggestion.category;
            
            button.addEventListener('click', () => {
                // Simulate user clicking the suggestion
                const question = suggestion.text;
                addMessage(question, true);
                
                // Show typing indicator
                const typingIndicator = document.createElement('div');
                typingIndicator.className = 'typing-indicator';
                typingIndicator.innerHTML = `
                    <span></span>
                    <span></span>
                    <span></span>
                `;
                
                const messageDiv = document.createElement('div');
                messageDiv.className = 'chatbot-message bot';
                messageDiv.appendChild(typingIndicator);
                chatMessages.appendChild(messageDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                // Simulate bot response after a delay
                setTimeout(() => {
                    // Remove typing indicator
                    messageDiv.remove();
                    
                    // Add bot response
                    const response = getBotResponse(question);
                    addMessage(response, false, role);
                }, 1000 + Math.random() * 1000);
            });
            
            buttonsContainer.appendChild(button);
        });
        
        suggestionsContainer.appendChild(buttonsContainer);
        
        // Add suggestions to the last bot message
        const lastBotMessage = document.querySelector('.chatbot-message.bot:last-child .message-content');
        if (lastBotMessage) {
            lastBotMessage.appendChild(suggestionsContainer);
        } else {
            // If no bot message exists, create one
            const messageDiv = document.createElement('div');
            messageDiv.className = 'chatbot-message bot';
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.appendChild(suggestionsContainer);
            messageDiv.appendChild(contentDiv);
            chatMessages.appendChild(messageDiv);
        }
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Handle role selection
    document.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            AppState.currentRole = role;
            
            // Show the app container and hide login
            document.getElementById('loginContainer').style.display = 'none';
            document.getElementById('appContainer').style.display = 'block';
            
            // Initialize the chat
            if (chatbotWidget.classList.contains('hidden')) {
                toggleChat();
            }
            initializeChatbot();
            
            // Dispatch role selected event
            const event = new CustomEvent('roleSelected', { detail: { role } });
            document.dispatchEvent(event);
        });
    });
    
    // Initialize the chat when a role is selected via event
    document.addEventListener('roleSelected', function(e) {
        if (chatbotWidget.classList.contains('hidden')) {
            toggleChat();
        }
        initializeChatbot();
    });
    
    // Initial state
    chatbotWidget.classList.add('hidden');
});

// Service Worker registration removed to fix 404 error

// Initialize Resize Observer for Responsive Charts
if (window.ResizeObserver) {
    const resizeObserver = new ResizeObserver(entries => {
        entries.forEach(entry => {
            if (entry.target.classList.contains('chart-container')) {
                // Redraw charts on resize
                setTimeout(() => {
                    initializeCharts();
                }, 100);
            }
        });
    });
    
    // Observe chart containers after they're created
    setTimeout(() => {
        document.querySelectorAll('.chart-container').forEach(container => {
            resizeObserver.observe(container);
        });
    }, 1000);
}

// Final initialization check
console.log('🚀 Groundwater Monitoring System fully initialized');
console.log('📱 Mobile-friendly features enabled');
console.log('🌐 Multi-language support ready');
console.log('📊 Role-based dashboards configured');
console.log('🔄 Real-time monitoring active');
console.log('✅ Ready for SIH 2024 demonstration!');