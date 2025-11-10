// Wine data and application state
let wineData = [];
let filteredWines = [];
let currentWine = null;
let wineMap = null;

// Italian regions with coordinates for the map
const italianRegions = {
    'SICILIA': { lat: 37.5, lng: 14.0, zoom: 7 },
    'TOSCANA': { lat: 43.5, lng: 11.0, zoom: 8 },
    'PIEMONTE': { lat: 44.5, lng: 8.0, zoom: 8 },
    'VENETO': { lat: 45.5, lng: 12.0, zoom: 8 },
    'PUGLIA': { lat: 40.5, lng: 17.0, zoom: 8 },
    'CAMPANIA': { lat: 40.5, lng: 15.0, zoom: 8 },
    'EMILIA-ROMAGNA': { lat: 44.5, lng: 11.0, zoom: 8 },
    'SARDEGNA': { lat: 40.0, lng: 9.0, zoom: 8 },
    'ABRUZZO': { lat: 42.0, lng: 14.0, zoom: 8 },
    'UMBRIA': { lat: 43.0, lng: 12.5, zoom: 9 },
    'LAZIO': { lat: 41.5, lng: 13.0, zoom: 8 },
    'LOMBARDIA': { lat: 45.5, lng: 10.0, zoom: 8 },
    'FRIULI-VENEZIA GIULIA': { lat: 46.0, lng: 13.0, zoom: 8 },
    'TRENTINO ALTO-ADIGE': { lat: 46.5, lng: 11.5, zoom: 8 },
    'LIGURIA': { lat: 44.0, lng: 8.5, zoom: 9 },
    'CALABRIA': { lat: 39.0, lng: 16.5, zoom: 8 },
    'BASILICATA': { lat: 40.5, lng: 16.0, zoom: 8 },
    'MOLISE': { lat: 41.5, lng: 14.5, zoom: 9 },
    "VALLE D'AOSTA": { lat: 45.5, lng: 7.5, zoom: 9 },
    'LE MARCHE': { lat: 43.5, lng: 13.0, zoom: 8 },
    'FRIULI': { lat: 46.0, lng: 13.0, zoom: 8 },
    'LUGANA DOC (VENETO)': { lat: 45.5, lng: 10.5, zoom: 10 },
    'TARANTO IGT (PUGLIA)': { lat: 40.5, lng: 17.0, zoom: 9 },
    'TOSCANA (BOLGHERI)': { lat: 43.0, lng: 10.5, zoom: 10 },
    'MATERA DOC (BASILICATA)': { lat: 40.5, lng: 16.5, zoom: 10 }
};

// Wine categories with icons
const wineCategories = {
    'VINI BIANCHI E ROSATI': { icon: 'fas fa-wine-glass', color: '#f8f9fa' },
    'VINI ROSSI': { icon: 'fas fa-wine-glass', color: '#dc3545' },
    'VINI BIANCHI': { icon: 'fas fa-wine-glass', color: '#f8f9fa' },
    'VINI ROSATI': { icon: 'fas fa-wine-glass', color: '#e83e8c' },
    'SPUMANTI': { icon: 'fas fa-glass-cheers', color: '#ffc107' },
    'VINI DOLCI': { icon: 'fas fa-wine-glass', color: '#6f42c1' }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    try {
        showLoading('Loading wine collection...');
        
        // Load wine data
        await loadWineData();
        
        // Initialize components
        initializeMap();
        populateFeaturedWines();
        populateCategories();
        setupMobileMenu();
        
        hideLoading();
    } catch (error) {
        console.error('Error initializing app:', error);
        hideLoading();
        showError('Failed to load wine data. Please refresh the page.');
    }
}

// Load wine data from JSON
async function loadWineData() {
    try {
        // For demo purposes, we'll create sample data since we can't load the JSON directly
        // In production, this would be: const response = await fetch('./data/wines.json');
        wineData = generateSampleWineData();
        filteredWines = [...wineData];
    } catch (error) {
        console.error('Error loading wine data:', error);
        throw error;
    }
}

// Generate sample wine data for demonstration
function generateSampleWineData() {
    const sampleWines = [
        {
            wine_number: "101",
            wine_name: "ZIBBIBO",
            wine_producer: "LIGHEA, DONNAFUGATA",
            wine_vintage: "(SICILIA DOC 2023)",
            wine_price: "48",
            wine_description: "ISLAND VIBE FROM PANTELLERIA",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: false,
            alcohol: "12.5%",
            aging: "Stainless steel, 4 months",
            varietals: "100% Zibibbo (Muscat of Alexandria)",
            soil: "Volcanic with sand and limestone",
            elevation: "50-200m"
        },
        {
            wine_number: "102",
            wine_name: "GRILLO",
            wine_producer: "GORGHI TONDI",
            wine_vintage: "(SICILIA DOC/TRAPANI 2023)",
            wine_price: "49",
            wine_description: "FRAGRANT, TROPICAL FRUIT",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true,
            alcohol: "13.0%",
            aging: "Stainless steel, 6 months",
            varietals: "100% Grillo",
            soil: "Clay-limestone with marine deposits",
            elevation: "100-300m"
        },
        {
            wine_number: "201",
            wine_name: "NERO D'AVOLA",
            wine_producer: "DONNAFUGATA",
            wine_vintage: "(SICILIA DOC 2022)",
            wine_price: "85",
            wine_description: "RICH, FULL-BODIED RED",
            region: "SICILIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.5%",
            aging: "French oak, 12 months",
            varietals: "100% Nero d'Avola",
            soil: "Clay and sandy loam",
            elevation: "200-400m"
        },
        {
            wine_number: "301",
            wine_name: "CHIANTI CLASSICO",
            wine_producer: "CASTELLO DI VOLPAIA",
            wine_vintage: "(TOSCANA DOCG 2021)",
            wine_price: "125",
            wine_description: "TRADITIONAL TUSCAN ELEGANCE",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true,
            alcohol: "13.5%",
            aging: "Slavonian oak, 18 months",
            varietals: "90% Sangiovese, 10% Canaiolo",
            soil: "Galestro and alberese",
            elevation: "450-600m"
        },
        {
            wine_number: "401",
            wine_name: "BAROLO",
            wine_producer: "PAOLO SCAVINO",
            wine_vintage: "(PIEMONTE DOCG 2020)",
            wine_price: "195",
            wine_description: "KING OF WINES, WINE OF KINGS",
            region: "PIEMONTE",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.5%",
            aging: "Large oak casks, 24 months",
            varietals: "100% Nebbiolo",
            soil: "Calcareous clay with sand",
            elevation: "300-500m"
        },
        {
            wine_number: "501",
            wine_name: "PROSECCO SUPERIORE",
            wine_producer: "ADAMI",
            wine_vintage: "(VENETO DOCG 2023)",
            wine_price: "32",
            wine_description: "SPARKLING FRESHNESS",
            region: "VENETO",
            wine_type: "SPUMANTE",
            category: "SPUMANTI",
            organic: true,
            alcohol: "11.5%",
            aging: "Stainless steel, 3 months",
            varietals: "100% Glera",
            soil: "Clay and limestone",
            elevation: "100-300m"
        }
    ];
    
    return sampleWines;
}

// Initialize the interactive map
function initializeMap() {
    // Create map centered on Italy
    wineMap = L.map('wineMap').setView([42.0, 12.5], 6);
    
    // Add tile layer with HTTPS
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(wineMap);
    
    // Add markers for each region
    Object.entries(italianRegions).forEach(([regionName, coords]) => {
        const regionWines = wineData.filter(wine => wine.region === regionName);
        const wineCount = regionWines.length;
        const avgPrice = wineCount > 0 ? 
            Math.round(regionWines.reduce((sum, wine) => sum + parseFloat(wine.wine_price || 0), 0) / wineCount) : 0;
        
        const marker = L.marker([coords.lat, coords.lng]).addTo(wineMap);
        
        marker.bindPopup(`
            <div class="region-popup">
                <h4>${regionName}</h4>
                <p>${wineCount} wines available</p>
                <p>Average price: €${avgPrice}</p>
                <button onclick="filterByRegion('${regionName}')" class="btn btn-sm btn-primary">
                    View Wines
                </button>
            </div>
        `);
        
        marker.on('click', function() {
            updateRegionInfo(regionName, regionWines);
        });
    });
}

// Update region information display
function updateRegionInfo(regionName, wines) {
    const regionNameEl = document.getElementById('regionName');
    const regionDescriptionEl = document.getElementById('regionDescription');
    const regionWineCountEl = document.getElementById('regionWineCount');
    const regionPriceRangeEl = document.getElementById('regionPriceRange');
    
    if (regionNameEl) regionNameEl.textContent = regionName;
    if (regionDescriptionEl) regionDescriptionEl.textContent = `Discover exceptional wines from ${regionName}`;
    if (regionWineCountEl) regionWineCountEl.textContent = `${wines.length} wines`;
    
    if (wines.length > 0) {
        const prices = wines.map(w => parseFloat(w.wine_price || 0)).filter(p => p > 0);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        if (regionPriceRangeEl) regionPriceRangeEl.textContent = `€${minPrice} - €${maxPrice}`;
    }
}

// Filter wines by region
function filterByRegion(regionName) {
    window.location.href = `wines.html?region=${encodeURIComponent(regionName)}`;
}

// Populate featured wines section
function populateFeaturedWines() {
    const featuredContainer = document.getElementById('featuredWines');
    if (!featuredContainer) return;
    
    // Get featured wines (premium wines with higher prices)
    const featuredWines = wineData
        .filter(wine => parseFloat(wine.wine_price || 0) > 80)
        .slice(0, 6);
    
    featuredContainer.innerHTML = featuredWines.map(wine => createWineCard(wine)).join('');
}

// Populate categories section
function populateCategories() {
    const categoriesContainer = document.getElementById('categoriesGrid');
    if (!categoriesContainer) return;
    
    const categories = [...new Set(wineData.map(wine => wine.category))];
    
    categoriesContainer.innerHTML = categories.map(category => {
        const categoryWines = wineData.filter(wine => wine.category === category);
        const categoryInfo = wineCategories[category] || { icon: 'fas fa-wine-glass', color: '#6c757d' };
        
        return `
            <div class="category-card" onclick="filterByCategory('${category}')">
                <div class="category-icon">
                    <i class="${categoryInfo.icon}" style="color: ${categoryInfo.color}"></i>
                </div>
                <h4 class="category-name">${category}</h4>
                <p class="category-count">${categoryWines.length} wines</p>
            </div>
        `;
    }).join('');
}

// Filter wines by category
function filterByCategory(category) {
    window.location.href = `wines.html?category=${encodeURIComponent(category)}`;
}

// Create wine card HTML
function createWineCard(wine) {
    const price = parseFloat(wine.wine_price || 0);
    const isOrganic = wine.organic;
    
    return `
        <div class="wine-card" onclick="viewWineDetails('${wine.wine_number}')">
            <div class="wine-card-image">
                <img src="https://images.unsplash.com/photo-1506377247379-2e1f3a2d6e34?w=300&h=400&fit=crop" alt="${wine.wine_name}">
                ${isOrganic ? '<div class="organic-badge"><i class="fas fa-leaf"></i></div>' : ''}
            </div>
            <div class="wine-card-content">
                <h4 class="wine-name">${wine.wine_name}</h4>
                <p class="wine-producer">${wine.wine_producer}</p>
                <p class="wine-region">${wine.region}</p>
                <div class="wine-price">€${price}</div>
            </div>
        </div>
    `;
}

// View wine details
function viewWineDetails(wineNumber) {
    window.location.href = `wine-details.html?wine=${wineNumber}`;
}

// Setup mobile menu
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileSideMenu = document.getElementById('mobileSideMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            mobileSideMenu.classList.add('active');
        });
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    
    // Populate mobile menu categories
    populateMobileMenu();
}

// Populate mobile menu
function populateMobileMenu() {
    const mobileMenuCategories = document.getElementById('mobileMenuCategories');
    if (!mobileMenuCategories) return;
    
    const categories = [...new Set(wineData.map(wine => wine.category))];
    
    mobileMenuCategories.innerHTML = categories.map(category => {
        const categoryWines = wineData.filter(wine => wine.category === category);
        return `
            <div class="mobile-menu-item" onclick="filterByCategory('${category}')">
                <span>${category}</span>
                <span class="wine-count">${categoryWines.length}</span>
            </div>
        `;
    }).join('');
}

// Close mobile menu
function closeMobileMenu() {
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileSideMenu = document.getElementById('mobileSideMenu');
    
    if (mobileOverlay) mobileOverlay.classList.remove('active');
    if (mobileSideMenu) mobileSideMenu.classList.remove('active');
}

// Loading and utility functions
function showLoading(message = 'Loading...') {
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingMessage = document.getElementById('loadingMessage');
    
    if (loadingMessage) loadingMessage.textContent = message;
    if (loadingOverlay) loadingOverlay.classList.add('active');
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) loadingOverlay.classList.remove('active');
}

function showError(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="error-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// Share functionality
function shareWine() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Link copied to clipboard!');
        });
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}