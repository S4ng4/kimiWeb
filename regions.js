// Regions page functionality
let wineData = [];
let regionsMap = null;
let selectedRegion = null;

// Italian regions data with detailed information
const italianRegionsData = {
    'SICILIA': {
        lat: 37.5,
        lng: 14.0,
        zoom: 7,
        description: 'The largest island in the Mediterranean, Sicily produces diverse wines from volcanic soils. Known for Nero d\'Avola, Grillo, and unique Etna wines.',
        climate: 'Mediterranean with hot, dry summers',
        keyGrapes: ['Nero d\'Avola', 'Grillo', 'Catarratto', 'Nerello Mascalese'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop'
    },
    'TOSCANA': {
        lat: 43.5,
        lng: 11.0,
        zoom: 8,
        description: 'Home to Chianti, Brunello di Montalcino, and Super Tuscans. Tuscany is synonymous with Sangiovese and rolling vineyard landscapes.',
        climate: 'Mediterranean with maritime influence',
        keyGrapes: ['Sangiovese', 'Trebbiano', 'Vermentino', 'Cabernet Sauvignon'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'PIEMONTE': {
        lat: 44.5,
        lng: 8.0,
        zoom: 8,
        description: 'The noble home of Barolo and Barbaresco. Piemonte produces some of Italy\'s most prestigious wines from the Nebbiolo grape.',
        climate: 'Continental with foggy autumns',
        keyGrapes: ['Nebbiolo', 'Barbera', 'Dolcetto', 'Moscato'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'VENETO': {
        lat: 45.5,
        lng: 12.0,
        zoom: 8,
        description: 'Famous for Prosecco, Amarone, and Soave. Veneto combines traditional methods with modern innovation.',
        climate: 'Temperate with Alpine influence',
        keyGrapes: ['Glera', 'Corvina', 'Garganega', 'Pinot Grigio'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'LOMBARDIA': {
        lat: 45.5,
        lng: 10.0,
        zoom: 8,
        description: 'Home to Franciacorta sparkling wines and Valtellina Nebbiolo. Lombardy offers elegant mountain-influenced wines.',
        climate: 'Alpine with continental influence',
        keyGrapes: ['Chardonnay', 'Pinot Nero', 'Nebbiolo', 'Trebbiano'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'PUGLIA': {
        lat: 40.5,
        lng: 17.0,
        zoom: 8,
        description: 'The heel of Italy\'s boot, producing robust reds from Primitivo and Negroamaro grapes in warm Mediterranean climate.',
        climate: 'Hot Mediterranean',
        keyGrapes: ['Primitivo', 'Negroamaro', 'Malvasia', 'Trebbiano'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'CAMPANIA': {
        lat: 40.5,
        lng: 15.0,
        zoom: 8,
        description: 'Ancient wine region with volcanic soils from Vesuvius. Home to Aglianico and Fiano grapes.',
        climate: 'Mediterranean with volcanic influence',
        keyGrapes: ['Aglianico', 'Fiano', 'Greco', 'Falanghina'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'EMILIA-ROMAGNA': {
        lat: 44.5,
        lng: 11.0,
        zoom: 8,
        description: 'Known for Lambrusco and Sangiovese di Romagna. A region of diverse terroirs and traditional winemaking.',
        climate: 'Continental with Adriatic influence',
        keyGrapes: ['Sangiovese', 'Lambrusco', 'Trebbiano', 'Albana'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'SARDEGNA': {
        lat: 40.0,
        lng: 9.0,
        zoom: 8,
        description: 'Island wines with unique character. Cannonau and Vermentino thrive in the Mediterranean climate.',
        climate: 'Mediterranean with maritime influence',
        keyGrapes: ['Cannonau', 'Vermentino', 'Carignano', 'Malvasia'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'ABRUZZO': {
        lat: 42.0,
        lng: 14.0,
        zoom: 8,
        description: 'Montepulciano d\'Abruzzo country. Coastal plains and mountain slopes create diverse growing conditions.',
        climate: 'Adriatic with mountain influence',
        keyGrapes: ['Montepulciano', 'Trebbiano', 'Pecorino', 'Cerasuolo'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'UMBRIA': {
        lat: 43.0,
        lng: 12.5,
        zoom: 9,
        description: 'The green heart of Italy, producing elegant wines from Sangiovese and Grechetto grapes.',
        climate: 'Continental with Mediterranean touches',
        keyGrapes: ['Sangiovese', 'Grechetto', 'Sagrantino', 'Trebbiano'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'LAZIO': {
        lat: 41.5,
        lng: 13.0,
        zoom: 8,
        description: 'Ancient Roman wine region surrounding Rome. Known for Frascati and Cesanese del Piglio.',
        climate: 'Mediterranean with volcanic soils',
        keyGrapes: ['Cesanese', 'Trebbiano', 'Malvasia', 'Bellone'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'LIGURIA': {
        lat: 44.0,
        lng: 8.5,
        zoom: 9,
        description: 'Coastal vineyards on steep terraces. Known for Vermentino and Pigato wines.',
        climate: 'Mediterranean with maritime influence',
        keyGrapes: ['Vermentino', 'Pigato', 'Rossese', 'Dolcetto'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'CALABRIA': {
        lat: 39.0,
        lng: 16.5,
        zoom: 8,
        description: 'The toe of Italy\'s boot, producing robust wines from Gaglioppo and Greco grapes.',
        climate: 'Hot Mediterranean',
        keyGrapes: ['Gaglioppo', 'Greco', 'Magliocco', 'Nerello'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'BASILICATA': {
        lat: 40.5,
        lng: 16.0,
        zoom: 8,
        description: 'Mountain region famous for Aglianico del Vulture, producing powerful and age-worthy red wines.',
        climate: 'Continental with mountain influence',
        keyGrapes: ['Aglianico', 'Greco', 'Malvasia', 'Sangiovese'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'MOLISE': {
        lat: 41.5,
        lng: 14.5,
        zoom: 9,
        description: 'Small region producing elegant wines from Montepulciano and Aglianico grapes.',
        climate: 'Continental with Adriatic influence',
        keyGrapes: ['Montepulciano', 'Aglianico', 'Trebbiano', 'Falanghina'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    "VALLE D'AOSTA": {
        lat: 45.5,
        lng: 7.5,
        zoom: 9,
        description: 'Alpine region producing unique mountain wines from indigenous grape varieties.',
        climate: 'Alpine with continental influence',
        keyGrapes: ['Petit Rouge', 'Fumin', 'Torrette', 'Prié Blanc'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'LE MARCHE': {
        lat: 43.5,
        lng: 13.0,
        zoom: 8,
        description: 'Adriatic region known for Verdicchio and Rosso Conero wines. Rolling hills and coastal influence.',
        climate: 'Adriatic with continental influence',
        keyGrapes: ['Verdicchio', 'Montepulciano', 'Sangiovese', 'Lacrima'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'FRIULI-VENEZIA GIULIA': {
        lat: 46.0,
        lng: 13.0,
        zoom: 8,
        description: 'Northeastern region producing elegant white wines and complex reds. Influenced by Alps and Adriatic.',
        climate: 'Continental with Alpine and Adriatic influence',
        keyGrapes: ['Pinot Grigio', 'Sauvignon Blanc', 'Friulano', 'Refosco'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    'TRENTINO ALTO-ADIGE': {
        lat: 46.5,
        lng: 11.5,
        zoom: 8,
        description: 'Alpine region producing crisp whites and elegant reds. German and Italian wine traditions combine.',
        climate: 'Alpine with continental influence',
        keyGrapes: ['Pinot Grigio', 'Chardonnay', 'Schiava', 'Lagrein'],
        wineCount: 0,
        avgPrice: 0,
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    }
};

// Initialize regions page
document.addEventListener('DOMContentLoaded', function() {
    initializeRegionsPage();
});

async function initializeRegionsPage() {
    try {
        showLoading('Loading regions...');
        
        // Load wine data
        await loadWineData();
        
        // Calculate region statistics
        calculateRegionStats();
        
        // Initialize map
        initializeRegionsMap();
        
        // Populate regions grid
        populateRegionsGrid();
        
        // Setup event listeners
        setupEventListeners();
        
        hideLoading();
    } catch (error) {
        console.error('Error initializing regions page:', error);
        hideLoading();
        showError('Failed to load regions. Please try again.');
    }
}

// Load wine data
async function loadWineData() {
    // Using sample data - in production this would load from JSON
    wineData = generateSampleWineData();
}

// Generate sample wine data
function generateSampleWineData() {
    return [
        {
            wine_number: "101",
            wine_name: "ZIBBIBO",
            wine_producer: "LIGHEA, DONNAFUGATA",
            wine_price: "48",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: false
        },
        {
            wine_number: "102",
            wine_name: "GRILLO",
            wine_producer: "GORGHI TONDI",
            wine_price: "49",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true
        },
        {
            wine_number: "201",
            wine_name: "NERO D'AVOLA",
            wine_producer: "DONNAFUGATA",
            wine_price: "85",
            region: "SICILIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "301",
            wine_name: "CHIANTI CLASSICO",
            wine_producer: "CASTELLO DI VOLPAIA",
            wine_price: "125",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true
        },
        {
            wine_number: "302",
            wine_name: "BRUNELLO DI MONTALCINO",
            wine_producer: "BIONDI SANTI",
            wine_price: "280",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "401",
            wine_name: "BAROLO",
            wine_producer: "PAOLO SCAVINO",
            wine_price: "195",
            region: "PIEMONTE",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "402",
            wine_name: "BARBARESCO",
            wine_producer: "GAJA",
            wine_price: "320",
            region: "PIEMONTE",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "501",
            wine_name: "PROSECCO SUPERIORE",
            wine_producer: "ADAMI",
            wine_price: "32",
            region: "VENETO",
            wine_type: "SPUMANTE",
            category: "SPUMANTI",
            organic: true
        },
        {
            wine_number: "502",
            wine_name: "FRANCIACORTA",
            wine_producer: "CA' DEL BOSCO",
            wine_price: "145",
            region: "LOMBARDIA",
            wine_type: "SPUMANTE",
            category: "SPUMANTI",
            organic: false
        },
        {
            wine_number: "601",
            wine_name: "PRIMITIVO DI MANDURIA",
            wine_producer: "FEUDO DI SANTA CROCE",
            wine_price: "75",
            region: "PUGLIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true
        },
        {
            wine_number: "701",
            wine_name: "TAURASI",
            wine_producer: "MASTROBERARDINO",
            wine_price: "125",
            region: "CAMPANIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "801",
            wine_name: "SANGIOVESE DI ROMAGNA",
            wine_producer: "FATTORIA PARADISO",
            wine_price: "65",
            region: "EMILIA-ROMAGNA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true
        },
        {
            wine_number: "901",
            wine_name: "CANNONAU DI SARDEGNA",
            wine_producer: "SELLA & MOSCA",
            wine_price: "85",
            region: "SARDEGNA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "1001",
            wine_name: "MONTEPULCIANO D'ABRUZZO",
            wine_producer: "CANTINA ZACCAGNINI",
            wine_price: "95",
            region: "ABRUZZO",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true
        },
        {
            wine_number: "1101",
            wine_name: "SAGRANTINO DI MONTEFALCO",
            wine_producer: "ARNALDO CAPRAI",
            wine_price: "165",
            region: "UMBRIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false
        },
        {
            wine_number: "1201",
            wine_name: "FRASCATI SUPERIORE",
            wine_producer: "FONTANA CANDIDA",
            wine_price: "45",
            region: "LAZIO",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true
        }
    ];
}

// Calculate region statistics from wine data
function calculateRegionStats() {
    Object.keys(italianRegionsData).forEach(regionName => {
        const regionWines = wineData.filter(wine => wine.region === regionName);
        const wineCount = regionWines.length;
        
        if (wineCount > 0) {
            const prices = regionWines.map(w => parseFloat(w.wine_price || 0));
            const avgPrice = Math.round(prices.reduce((sum, price) => sum + price, 0) / wineCount);
            
            italianRegionsData[regionName].wineCount = wineCount;
            italianRegionsData[regionName].avgPrice = avgPrice;
        } else {
            italianRegionsData[regionName].wineCount = 0;
            italianRegionsData[regionName].avgPrice = 0;
        }
    });
}

// Initialize the interactive map
function initializeRegionsMap() {
    // Create map centered on Italy
    regionsMap = L.map('regionsMap').setView([42.0, 12.5], 6);
    
    // Add tile layer with HTTPS
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(regionsMap);
    
    // Add markers for each region
    Object.entries(italianRegionsData).forEach(([regionName, regionData]) => {
        if (regionData.wineCount > 0) {
            const marker = L.marker([regionData.lat, regionData.lng]).addTo(regionsMap);
            
            marker.bindPopup(`
                <div class="region-popup">
                    <h4>${regionName}</h4>
                    <p>${regionData.wineCount} wines available</p>
                    <p>Average price: €${regionData.avgPrice}</p>
                    <button onclick="selectRegion('${regionName}')" class="btn btn-sm btn-primary">
                        View Details
                    </button>
                </div>
            `);
            
            marker.on('click', function() {
                selectRegion(regionName);
            });
        }
    });
}

// Select region and update display
function selectRegion(regionName) {
    selectedRegion = regionName;
    const regionData = italianRegionsData[regionName];
    
    // Update map overlay
    document.getElementById('regionName').textContent = regionName;
    document.getElementById('regionDescription').textContent = regionData.description;
    document.getElementById('regionWineCount').textContent = `${regionData.wineCount} wines`;
    document.getElementById('regionPriceRange').textContent = `Average price: €${regionData.avgPrice}`;
    
    const viewWinesBtn = document.getElementById('viewRegionWines');
    viewWinesBtn.style.display = 'block';
    viewWinesBtn.onclick = () => viewWinesFromRegion(regionName);
    
    // Center map on selected region
    regionsMap.setView([regionData.lat, regionData.lng], regionData.zoom);
}

// Populate regions grid
function populateRegionsGrid() {
    const container = document.getElementById('regionsGrid');
    if (!container) return;
    
    const regionsWithWines = Object.entries(italianRegionsData)
        .filter(([name, data]) => data.wineCount > 0)
        .sort((a, b) => b[1].wineCount - a[1].wineCount);
    
    container.innerHTML = regionsWithWines.map(([regionName, regionData]) => `
        <div class="region-card" onclick="showRegionDetails('${regionName}')">
            <div class="region-card-image">
                <img src="${regionData.image}" alt="${regionName} landscape">
                <div class="region-overlay">
                    <div class="region-stats-overlay">
                        <span class="wine-count">${regionData.wineCount} wines</span>
                        <span class="avg-price">Avg €${regionData.avgPrice}</span>
                    </div>
                </div>
            </div>
            <div class="region-card-content">
                <h3 class="region-name">${regionName}</h3>
                <p class="region-description">${regionData.description.substring(0, 120)}...</p>
                <div class="region-details">
                    <div class="region-detail">
                        <span class="detail-label">Climate:</span>
                        <span class="detail-value">${regionData.climate}</span>
                    </div>
                    <div class="region-detail">
                        <span class="detail-label">Key Grapes:</span>
                        <span class="detail-value">${regionData.keyGrapes.join(', ')}</span>
                    </div>
                </div>
                <div class="region-actions">
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewWinesFromRegion('${regionName}')">
                        View Wines
                    </button>
                    <button class="btn btn-outline-secondary btn-sm" onclick="event.stopPropagation(); selectRegion('${regionName}')">
                        Show on Map
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show region details in modal
function showRegionDetails(regionName) {
    const regionData = italianRegionsData[regionName];
    const modal = new bootstrap.Modal(document.getElementById('regionModal'));
    
    document.getElementById('regionModalTitle').textContent = regionName;
    document.getElementById('regionModalBody').innerHTML = `
        <div class="region-detail-modal">
            <div class="region-image">
                <img src="${regionData.image}" alt="${regionName}" class="img-fluid rounded">
            </div>
            <div class="region-info">
                <h5>About ${regionName}</h5>
                <p>${regionData.description}</p>
                
                <div class="region-specs">
                    <div class="spec-row">
                        <strong>Climate:</strong>
                        <span>${regionData.climate}</span>
                    </div>
                    <div class="spec-row">
                        <strong>Key Grape Varieties:</strong>
                        <span>${regionData.keyGrapes.join(', ')}</span>
                    </div>
                    <div class="spec-row">
                        <strong>Wines Available:</strong>
                        <span>${regionData.wineCount} wines</span>
                    </div>
                    <div class="spec-row">
                        <strong>Average Price:</strong>
                        <span>€${regionData.avgPrice}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('viewRegionWinesModal').onclick = () => {
        modal.hide();
        viewWinesFromRegion(regionName);
    };
    
    modal.show();
}

// View wines from specific region
function viewWinesFromRegion(regionName) {
    window.location.href = `wines.html?region=${encodeURIComponent(regionName)}`;
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu setup would go here if needed
}

// Utility functions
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
    
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}