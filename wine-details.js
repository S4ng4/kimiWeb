// Wine details page functionality
let currentWine = null;
let allWines = [];

// Initialize wine details page
document.addEventListener('DOMContentLoaded', function() {
    initializeWineDetails();
});

async function initializeWineDetails() {
    try {
        showLoading('Loading wine details...');
        
        // Get wine number from URL
        const urlParams = new URLSearchParams(window.location.search);
        const wineNumber = urlParams.get('wine');
        
        if (!wineNumber) {
            showError('No wine specified. Please go back and select a wine.');
            hideLoading();
            return;
        }
        
        // Load wine data
        await loadWineData();
        
        // Find current wine
        currentWine = allWines.find(wine => wine.wine_number === wineNumber);
        
        if (!currentWine) {
            showError('Wine not found. Please go back and select a different wine.');
            hideLoading();
            return;
        }
        
        // Display wine details
        displayWineDetails();
        
        // Generate recommendations
        generateRecommendations();
        
        hideLoading();
    } catch (error) {
        console.error('Error initializing wine details:', error);
        hideLoading();
        showError('Failed to load wine details. Please try again.');
    }
}

// Load wine data
async function loadWineData() {
    // For demo purposes, using sample data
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
            wine_description: "ISLAND VIBE FROM PANTELLERIA - A fragrant white wine with tropical fruit notes and mineral complexity from the volcanic soils of Pantelleria.",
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
            wine_description: "FRAGRANT, TROPICAL FRUIT - A crisp and aromatic white wine showcasing the best of Sicilian Grillo grapes with notes of citrus and tropical fruits.",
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
            wine_description: "CHARD WITH LOCAL SICILIAN GRAPES - An elegant blend that combines international Chardonnay with native Sicilian varieties for a unique expression.",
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
            wine_number: "201",
            wine_name: "NERO D'AVOLA",
            wine_producer: "DONNAFUGATA",
            wine_vintage: "(SICILIA DOC 2022)",
            wine_price: "85",
            wine_description: "RICH, FULL-BODIED RED - The flagship red grape of Sicily, offering intense flavors of dark fruit, spice, and Mediterranean herbs.",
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
            wine_description: "VOLCANIC ELEGANCE - A refined red from the slopes of Mount Etna, showing mineral complexity and elegant tannins.",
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
            wine_number: "301",
            wine_name: "CHIANTI CLASSICO",
            wine_producer: "CASTELLO DI VOLPAIA",
            wine_vintage: "(TOSCANA DOCG 2021)",
            wine_price: "125",
            wine_description: "TRADITIONAL TUSCAN ELEGANCE - Classic Chianti showing cherry fruit, herbal notes, and firm tannins with beautiful acidity.",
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
            wine_description: "NOBLE TUSCAN MASTERPIECE - The pinnacle of Sangiovese expression, offering complexity, longevity, and refined elegance.",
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
            wine_number: "401",
            wine_name: "BAROLO",
            wine_producer: "PAOLO SCAVINO",
            wine_vintage: "(PIEMONTE DOCG 2020)",
            wine_price: "195",
            wine_description: "KING OF WINES, WINE OF KINGS - Nebbiolo at its finest, showing rose, tar, and cherry with powerful structure and great aging potential.",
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
            wine_description: "PIEDMONTESE NOBILITY - Elegant and refined Nebbiolo showing floral aromatics, silky tannins, and exceptional finesse.",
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
            wine_number: "501",
            wine_name: "PROSECCO SUPERIORE",
            wine_producer: "ADAMI",
            wine_vintage: "(VENETO DOCG 2023)",
            wine_price: "32",
            wine_description: "SPARKLING FRESHNESS - Crisp and refreshing sparkling wine with delicate fruit flavors and fine perlage.",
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
            wine_description: "ITALIAN CHAMPAGNE METHOD - Elegant sparkling wine made using traditional methods, showing complexity and finesse.",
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

// Display wine details
function displayWineDetails() {
    if (!currentWine) return;
    
    // Update breadcrumb
    const wineBreadcrumb = document.getElementById('wineBreadcrumb');
    if (wineBreadcrumb) wineBreadcrumb.textContent = currentWine.wine_name;
    
    // Update wine information
    document.getElementById('wineName').textContent = currentWine.wine_name;
    document.getElementById('wineProducer').textContent = currentWine.wine_producer;
    document.getElementById('wineVintage').textContent = currentWine.wine_vintage;
    document.getElementById('wineRegion').textContent = currentWine.region;
    document.getElementById('winePrice').textContent = `€${currentWine.wine_price}`;
    document.getElementById('wineType').textContent = currentWine.wine_type;
    document.getElementById('wineDescription').textContent = currentWine.wine_description;
    document.getElementById('alcoholContent').textContent = currentWine.alcohol;
    document.getElementById('varietals').textContent = currentWine.varietals;
    document.getElementById('aging').textContent = currentWine.aging;
    document.getElementById('soil').textContent = currentWine.soil;
    document.getElementById('elevation').textContent = currentWine.elevation;
    
    // Show/hide organic badge
    const organicBadge = document.getElementById('organicBadge');
    if (organicBadge) {
        organicBadge.style.display = currentWine.organic ? 'inline-flex' : 'none';
    }
    
    // Update wine type badge class
    const wineTypeBadge = document.getElementById('wineType');
    if (wineTypeBadge) {
        wineTypeBadge.className = `wine-type-badge ${getWineTypeClass(currentWine.wine_type)}`;
    }
}

// Get CSS class for wine type
function getWineTypeClass(wineType) {
    const typeClasses = {
        'BIANCO': 'wine-type-white',
        'ROSSO': 'wine-type-red',
        'ROSATO': 'wine-type-rose',
        'SPUMANTE': 'wine-type-sparkling',
        'DOLCE': 'wine-type-sweet'
    };
    return typeClasses[wineType] || 'wine-type-default';
}

// Generate wine recommendations
function generateRecommendations() {
    if (!currentWine) return;
    
    const recommendations = findSimilarWines(currentWine);
    displayRecommendations(recommendations);
}

// Find similar wines based on multiple criteria
function findSimilarWines(wine) {
    const currentPrice = parseFloat(wine.wine_price || 0);
    const currentRegion = wine.region;
    const currentType = wine.wine_type;
    const currentCategory = wine.category;
    
    // Score all wines based on similarity
    const scoredWines = allWines
        .filter(w => w.wine_number !== wine.wine_number)
        .map(candidate => {
            let score = 0;
            
            // Region similarity (high weight)
            if (candidate.region === currentRegion) score += 30;
            
            // Wine type similarity (high weight)
            if (candidate.wine_type === currentType) score += 25;
            
            // Category similarity (medium weight)
            if (candidate.category === currentCategory) score += 15;
            
            // Price similarity (medium weight)
            const candidatePrice = parseFloat(candidate.wine_price || 0);
            const priceDiff = Math.abs(candidatePrice - currentPrice);
            const priceScore = Math.max(0, 20 - priceDiff / 10);
            score += priceScore;
            
            // Organic preference (low weight)
            if (candidate.organic === wine.organic) score += 5;
            
            return { wine: candidate, score };
        })
        .sort((a, b) => b.score - a.score);
    
    // Select top recommendations with price variations
    const recommendations = [];
    const usedWines = new Set();
    
    // 1. Similar wine (similar price, same region/type)
    const similarWine = scoredWines.find(item => {
        const price = parseFloat(item.wine.wine_price || 0);
        return Math.abs(price - currentPrice) <= currentPrice * 0.3 && !usedWines.has(item.wine.wine_number);
    });
    
    if (similarWine) {
        recommendations.push({ ...similarWine.wine, reason: 'Similar style & price' });
        usedWines.add(similarWine.wine.wine_number);
    }
    
    // 2. Premium option (double the price or more)
    const premiumWine = scoredWines.find(item => {
        const price = parseFloat(item.wine.wine_price || 0);
        return price >= currentPrice * 1.8 && !usedWines.has(item.wine.wine_number);
    }) || scoredWines.find(item => {
        const price = parseFloat(item.wine.wine_price || 0);
        return price > currentPrice && !usedWines.has(item.wine.wine_number);
    });
    
    if (premiumWine) {
        recommendations.push({ ...premiumWine.wine, reason: 'Premium upgrade' });
        usedWines.add(premiumWine.wine.wine_number);
    }
    
    // 3. Alternative option (different but complementary)
    const alternativeWine = scoredWines.find(item => !usedWines.has(item.wine.wine_number));
    
    if (alternativeWine) {
        recommendations.push({ ...alternativeWine.wine, reason: 'Alternative style' });
        usedWines.add(alternativeWine.wine.wine_number);
    }
    
    // Ensure we have 3 recommendations
    while (recommendations.length < 3) {
        const fallback = scoredWines.find(item => !usedWines.has(item.wine.wine_number));
        if (fallback) {
            recommendations.push({ ...fallback.wine, reason: 'From our collection' });
            usedWines.add(fallback.wine.wine_number);
        } else {
            break;
        }
    }
    
    return recommendations.slice(0, 3);
}

// Display wine recommendations
function displayRecommendations(recommendations) {
    const container = document.getElementById('recommendedWines');
    if (!container) return;
    
    container.innerHTML = recommendations.map(wine => `
        <div class="recommended-wine-card" onclick="viewWineDetails('${wine.wine_number}')">
            <div class="recommended-wine-image">
                <img src="https://images.unsplash.com/photo-1506377247379-2e1f3a2d6e34?w=300&h=400&fit=crop" alt="${wine.wine_name}">
                ${wine.organic ? '<div class="organic-badge"><i class="fas fa-leaf"></i></div>' : ''}
            </div>
            <div class="recommended-wine-content">
                <h4 class="recommended-wine-name">${wine.wine_name}</h4>
                <p class="recommended-wine-producer">${wine.wine_producer}</p>
                <p class="recommended-wine-region">${wine.region}</p>
                <div class="recommended-wine-price">€${wine.wine_price}</div>
                <div class="recommended-reason">${wine.reason}</div>
            </div>
        </div>
    `).join('');
}

// View wine details
function viewWineDetails(wineNumber) {
    window.location.href = `wine-details.html?wine=${wineNumber}`;
}

// Share wine functionality
function shareWine() {
    if (navigator.share) {
        navigator.share({
            title: `${currentWine.wine_name} - Gran Caffè L'Aquila`,
            text: `Discover ${currentWine.wine_name} from ${currentWine.wine_producer}`,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('Wine link copied to clipboard!');
        }).catch(() => {
            showNotification('Unable to copy link. Please copy manually.');
        });
    }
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