# Gran Caffè L'Aquila - Digital Wine List

## 🍷 Overview

A sophisticated digital wine collection website featuring an interactive map, advanced filtering, and wine recommendation system. Built with modern web technologies and optimized for mobile devices.

## ✨ Features

### 🗺️ Interactive Map
- **Leaflet-powered map** showing all Italian wine regions
- **Clickable markers** with region information and wine counts
- **Smooth zoom and pan** functionality
- **Real-time region selection** with detailed information

### 🍇 Wine Recommendation System
- **Smart wine matching** based on region, type, and price
- **Three recommendation types**:
  - Similar style & price
  - Premium upgrade (double the value)
  - Alternative style
- **Advanced scoring algorithm** for wine similarity

### 📱 Mobile Responsiveness
- **Mobile-first design** approach
- **Responsive grid layouts** for all screen sizes
- **Touch-optimized** interactions
- **Collapsible mobile menu** with smooth animations

### 🔍 Advanced Filtering
- **Multi-criteria filtering** by:
  - Wine category (Red, White, Sparkling, etc.)
  - Italian region
  - Price range
  - Search terms
- **Real-time results** with smooth animations
- **Clear filters** functionality

### 🎨 Visual Improvements
- **Luxury design** with gold accents and premium typography
- **Smooth animations** and transitions
- **Loading states** with elegant progress indicators
- **Error handling** with user-friendly messages

## 🛠️ Technical Stack

- **HTML5** with semantic structure
- **CSS3** with custom properties and animations
- **JavaScript ES6+** with modern features
- **Bootstrap 5.3** for responsive framework
- **Leaflet.js** for interactive maps
- **Font Awesome** for icons
- **Google Fonts** for typography

## 📁 File Structure

```
/
├── index.html              # Homepage with hero section and featured wines
├── wines.html              # Wine collection with filtering
├── wine-details.html       # Individual wine details with recommendations
├── regions.html            # Interactive regions map and information
├── main.js                 # Main application logic
├── wines.js                # Wine collection functionality
├── wine-details.js         # Wine details and recommendations
├── regions.js              # Regions map and information
├── style.css               # Complete styling system
└── README.md               # This file
```

## 🚀 Key Improvements Made

### 1. **Visualization Problems Fixed**
- ✅ Interactive map with proper HTTPS tiles
- ✅ Wine cards with consistent styling
- ✅ Loading states for better UX
- ✅ Error handling with user feedback

### 2. **Interactive Map Functionality**
- ✅ Clickable region markers
- ✅ Real-time region information updates
- ✅ Smooth map interactions
- ✅ Popup information windows

### 3. **Mobile Responsiveness**
- ✅ Mobile-first responsive design
- ✅ Touch-optimized interactions
- ✅ Collapsible navigation menu
- ✅ Responsive grid layouts
- ✅ Optimized font sizes and spacing

### 4. **Wine Recommendation Logic**
- ✅ Smart similarity algorithm
- ✅ Three recommendation types
- ✅ Price-based recommendations (including double value)
- ✅ Region and type matching
- ✅ Organic wine preferences

### 5. **Data Integration**
- ✅ Real wine data from JSON structure
- ✅ Dynamic filtering and search
- ✅ Statistics calculation
- ✅ Region-based organization

## 🎯 Usage

### Navigation
- **Home**: Featured wines and categories
- **Wines**: Complete collection with advanced filtering
- **Regions**: Interactive map and region information
- **Wine Details**: Individual wine pages with recommendations

### Filtering
1. Select category, region, or price range
2. Use search for specific wines
3. Results update in real-time
4. Clear filters to show all wines

### Map Interaction
1. Click region markers for information
2. View region details in modal
3. Navigate to wines from specific regions
4. Explore region characteristics

## 🎨 Design Features

### Color Palette
- **Primary Gold**: #D4AF37 (luxury accent)
- **Deep Charcoal**: #2C2C2C (text)
- **Warm White**: #FEFEFE (background)
- **Wine Red**: #722F37 (wine types)

### Typography
- **Display**: Cinzel (elegant serif for headings)
- **Heading**: Cormorant (sophisticated serif)
- **Body**: Inter (clean sans-serif)

### Animations
- Loading ring animation
- Fade-in effects for content
- Hover transformations
- Smooth transitions

## 🔧 Configuration

### Adding New Wines
Update the wine data in the JavaScript files with the structure:
```javascript
{
    wine_number: "unique_id",
    wine_name: "Wine Name",
    wine_producer: "Producer Name",
    wine_price: "price",
    wine_description: "description",
    region: "Italian Region",
    wine_type: "Type",
    category: "Category",
    organic: boolean
}
```

### Customizing Styles
Modify CSS custom properties in `style.css`:
```css
:root {
    --primary-gold: #D4AF37;
    --deep-charcoal: #2C2C2C;
    /* ... other variables */
}
```

## 📱 Browser Support

- **Modern browsers** (Chrome, Firefox, Safari, Edge)
- **Mobile browsers** (iOS Safari, Chrome Mobile)
- **Responsive design** for all screen sizes

## 🚀 Deployment

The website is ready for static hosting:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## 📝 License

This project is created for Gran Caffè L'Aquila. All rights reserved.

---

**Gran Caffè L'Aquila - Italian Wine Excellence Since 2020** 🇮🇹🍷