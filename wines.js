// Wines page functionality
let allWines = [];
let filteredWines = [];
let currentPage = 1;
const winesPerPage = 12;

// Initialize wines page
document.addEventListener('DOMContentLoaded', function() {
    initializeWinesPage();
});

async function initializeWinesPage() {
    try {
        showLoading('Loading wines...');
        
        // Load wine data
        await loadWineData();
        
        // Get URL parameters for filtering
        const urlParams = new URLSearchParams(window.location.search);
        const region = urlParams.get('region');
        const category = urlParams.get('category');
        
        // Apply URL filters if present
        if (region) {
            document.getElementById('regionFilter').value = region;
        }
        if (category) {
            document.getElementById('categoryFilter').value = category;
        }
        
        // Setup filters
        setupFilters();
        
        // Initial display
        filterWines();
        displayWines();
        
        hideLoading();
    } catch (error) {
        console.error('Error initializing wines page:', error);
        hideLoading();
        showError('Failed to load wines. Please try again.');
    }
}

// Load wine data
async function loadWineData() {
    // Using sample data for demo
    allWines = generateSampleWineData();
}

// Generate sample wine data
function generateSampleWineData() {
    return [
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
            wine_number: "103",
            wine_name: "LA SEGRETA",
            wine_producer: "PLANETA",
            wine_vintage: "(SICILIA DOC 2021)",
            wine_price: "49",
            wine_description: "CHARD WITH LOCAL SICILIAN GRAPES",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true,
            alcohol: "13.5%",
            aging: "Stainless steel fermentation, 6 months on lees",
            varietals: "60% Grecanico, 20% Chardonnay, 20% Viognier",
            soil: "Clay-limestone with volcanic minerals",
            elevation: "200-400m"
        },
        {
            wine_number: "104",
            wine_name: "CARTAGHO",
            wine_producer: "FEUDO ARANCIO",
            wine_vintage: "(SICILIA DOC 2022)",
            wine_price: "52",
            wine_description: "INTENSE & PERSISTENT",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: false,
            alcohol: "13.0%",
            aging: "Stainless steel, 5 months",
            varietals: "100% Grillo",
            soil: "Sandy loam",
            elevation: "100-250m"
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
            wine_number: "202",
            wine_name: "ETNA ROSSO",
            wine_producer: "TENUTA DELLE TERRE NERE",
            wine_vintage: "(SICILIA DOC 2021)",
            wine_price: "95",
            wine_description: "VOLCANIC ELEGANCE",
            region: "SICILIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true,
            alcohol: "14.0%",
            aging: "French oak, 14 months",
            varietals: "Nerello Mascalese, Nerello Cappuccio",
            soil: "Volcanic ash and lava",
            elevation: "600-900m"
        },
        {
            wine_number: "203",
            wine_name: "CEPU",
            wine_producer: "FEUDO ARANCIO",
            wine_vintage: "(SICILIA DOC 2020)",
            wine_price: "89",
            wine_description: "BOLD & STRUCTURED",
            region: "SICILIA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.5%",
            aging: "French oak, 18 months",
            varietals: "Nero d'Avola, Cabernet Sauvignon",
            soil: "Clay and limestone",
            elevation: "150-350m"
        },
        {
            wine_number: "204",
            wine_name: "DAMARINO",
            wine_producer: "FEUDO ARANCIO",
            wine_vintage: "(SICILIA DOC 2022)",
            wine_price: "45",
            wine_description: "FRESH & VERSATILE",
            region: "SICILIA",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: false,
            alcohol: "12.5%",
            aging: "Stainless steel, 4 months",
            varietals: "100% Catarratto",
            soil: "Clay and sand",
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
            wine_number: "302",
            wine_name: "BRUNELLO DI MONTALCINO",
            wine_producer: "BIONDI SANTI",
            wine_vintage: "(TOSCANA DOCG 2019)",
            wine_price: "280",
            wine_description: "NOBLE TUSCAN MASTERPIECE",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.5%",
            aging: "Slavonian oak, 36 months",
            varietals: "100% Sangiovese Grosso",
            soil: "Galestro and clay",
            elevation: "400-500m"
        },
        {
            wine_number: "303",
            wine_name: "VERRAZZANO",
            wine_producer: "CASTELLO DI VERRAZZANO",
            wine_vintage: "(TOSCANA IGT 2020)",
            wine_price: "195",
            wine_description: "SUPER TUSCAN EXCELLENCE",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: true,
            alcohol: "14.0%",
            aging: "French oak, 24 months",
            varietals: "Sangiovese, Cabernet Sauvignon, Merlot",
            soil: "Clay and limestone",
            elevation: "300-450m"
        },
        {
            wine_number: "304",
            wine_name: "CARMIGNANO",
            wine_producer: "VILLA DI CAZZANO",
            wine_vintage: "(TOSCANA DOCG 2021)",
            wine_price: "165",
            wine_description: "HISTORIC TUSCAN TREASURE",
            region: "TOSCANA",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.0%",
            aging: "French oak, 20 months",
            varietals: "Sangiovese, Cabernet Sauvignon",
            soil: "Clay and marl",
            elevation: "250-400m"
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
            wine_number: "402",
            wine_name: "BARBARESCO",
            wine_producer: "GAJA",
            wine_vintage: "(PIEMONTE DOCG 2020)",
            wine_price: "320",
            wine_description: "PIEDMONTESE NOBILITY",
            region: "PIEMONTE",
            wine_type: "ROSSO",
            category: "VINI ROSSI",
            organic: false,
            alcohol: "14.0%",
            aging: "French oak, 18 months",
            varietals: "100% Nebbiolo",
            soil: "Calcareous marl",
            elevation: "250-400m"
        },
        {
            wine_number: "403",
            wine_name: "GAVI",
            wine_producer: "LA GIUSTINIANA",
            wine_vintage: "(PIEMONTE DOCG 2023)",
            wine_price: "85",
            wine_description: "PIEDMONTESE WHITES",
            region: "PIEMONTE",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true,
            alcohol: "13.0%",
            aging: "Stainless steel, 6 months",
            varietals: "100% Cortese",
            soil: "Clay and limestone",
            elevation: "200-350m"
        },
        {
            wine_number: "404",
            wine_name: "ROERO ARNEIS",
            wine_producer: "MATTEO CORREGGIA",
            wine_vintage: "(PIEMONTE DOCG 2023)",
            wine_price: "75",
            wine_description: "AROMATIC PIEDMONTE WHITES",
            region: "PIEMONTE",
            wine_type: "BIANCO",
            category: "VINI BIANCHI E ROSATI",
            organic: true,
            alcohol: "13.5%",
            aging: "Stainless steel, 4 months",
            varietals: "100% Arneis",
            soil: "Sandy clay",
            elevation: "250-400m"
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
        },
        {
            wine_number: "502",
            wine_name: "FRANCIACORTA",
            wine_producer: "CA' DEL BOSCO",
            wine_vintage: "(LOMBARDIA DOCG 2020)",
            wine_price: "145",
            wine_description: "ITALIAN CHAMPAGNE METHOD",
            region: "LOMBARDIA",
            wine_type: "SPUMANTE",
            category: "SPUMANTI",
            organic: false,
            alcohol: "12.5%",
            aging: "Sur lie, 24 months",
            varietals: "Chardonnay, Pinot Nero, Pinot Bianco",
            soil: "Morainic soils",
            elevation: "200-400m"
        }
    ];
}

// Setup filter functionality
function setupFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const regionFilter = document.getElementById('regionFilter');
    const priceFilter = document.getElementById('priceFilter');
    const searchInput = document.getElementById('searchInput');
    const clearFilters = document.getElementById('clearFilters');
    
    // Add event listeners
    categoryFilter.addEventListener('change', filterWines);
    regionFilter.addEventListener('change', filterWines);
    priceFilter.addEventListener('change', filterWines);
    searchInput.addEventListener('input', debounce(filterWines, 300));
    clearFilters.addEventListener('click', clearAllFilters);
}

// Filter wines based on current selections
function filterWines() {
    const category = document.getElementById('categoryFilter').value;
    const region = document.getElementById('regionFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredWines = allWines.filter(wine => {
        // Category filter
        if (category && wine.category !== category) return false;
        
        // Region filter
        if (region && wine.region !== region) return false;
        
        // Price filter
        if (priceRange) {
            const price = parseFloat(wine.wine_price || 0);
            switch (priceRange) {
                case '0-50':
                    if (price > 50) return false;
                    break;
                case '50-100':
                    if (price < 50 || price > 100) return false;
                    break;
                case '100-200':
                    if (price < 100 || price > 200) return false;
                    break;
                case '200+':
                    if (price < 200) return false;
                    break;
            }
        }
        
        // Search filter
        if (searchTerm) {
            const searchableText = `${wine.wine_name} ${wine.wine_producer} ${wine.region} ${wine.varietals}`.toLowerCase();
            if (!searchableText.includes(searchTerm)) return false;
        }
        
        return true;
    });
    
    // Reset pagination
    currentPage = 1;
    
    // Update display
    displayWines();
    updateResultsCount();
}

// Display wines with pagination
function displayWines() {
    const container = document.getElementById('winesGrid');
    if (!container) return;
    
    const startIndex = 0;
    const endIndex = currentPage * winesPerPage;
    const winesToShow = filteredWines.slice(startIndex, endIndex);
    
    container.innerHTML = winesToShow.map(wine => createWineCard(wine)).join('');
    
    // Show/hide load more button
    const loadMoreContainer = document.getElementById('loadMoreContainer');
    if (loadMoreContainer) {
        loadMoreContainer.style.display = endIndex < filteredWines.length ? 'block' : 'none';
    }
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
                <div class="wine-type">${wine.wine_type}</div>
            </div>
        </div>
    `;
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('regionFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('searchInput').value = '';
    
    filterWines();
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        const total = filteredWines.length;
        const showing = Math.min(currentPage * winesPerPage, total);
        
        if (total === allWines.length) {
            resultsCount.textContent = `Showing all ${total} wines`;
        } else {
            resultsCount.textContent = `Showing ${showing} of ${total} filtered wines`;
        }
    }
}

// Load more wines
function loadMoreWines() {
    currentPage++;
    displayWines();
    updateResultsCount();
}

// View wine details
function viewWineDetails(wineNumber) {
    window.location.href = `wine-details.html?wine=${wineNumber}`;
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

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

// Setup load more button
document.addEventListener('DOMContentLoaded', function() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreWines);
    }
});