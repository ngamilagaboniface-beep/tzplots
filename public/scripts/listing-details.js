// Property details functionality
document.addEventListener('DOMContentLoaded', function() {
    const propertyDetailContainer = document.getElementById('property-detail');
    
    // Get listing ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const listingId = parseInt(urlParams.get('id'));
    
    // Sample listings data (same as in listings.js for consistency)
    const allListings = [
        {
            id: 1,
            title: "Prime Plot in Dar es Salaam",
            price: "TZS 45,000,000",
            location: "Mbezi Luis, Dar es Salaam",
            size: "500 sqm",
            description: "Excellent residential plot in a secure gated community with all utilities nearby. Perfect for building your dream home.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+1+Front",
                "https://via.placeholder.com/800x600?text=Plot+1+Side",
                "https://via.placeholder.com/800x600?text=Plot+1+Aerial"
            ],
            features: [
                "Secure gated community",
                "Water and electricity connections",
                "Near schools and shopping centers",
                "Good road access"
            ]
        },
        {
            id: 2,
            title: "Beachfront Land in Zanzibar",
            price: "TZS 120,000,000",
            location: "Nungwi, Zanzibar",
            size: "800 sqm",
            description: "Stunning beachfront property with direct access to white sandy beaches and crystal clear waters. Ideal for resort development or private villa.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+2+Beach",
                "https://via.placeholder.com/800x600?text=Plot+2+Ocean",
                "https://via.placeholder.com/800x600?text=Plot+2+Sunset"
            ],
            features: [
                "Direct beachfront access",
                "Ocean views",
                "Tourism zone approved",
                "Utilities available"
            ]
        },
        {
            id: 3,
            title: "Agricultural Land in Arusha",
            price: "TZS 30,000,000",
            location: "Arusha Rural, Arusha",
            size: "2 acres",
            description: "Fertile agricultural land suitable for various crops or livestock farming. Located near water sources with good road access.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+3+Farm",
                "https://via.placeholder.com/800x600?text=Plot+3+Crops",
                "https://via.placeholder.com/800x600?text=Plot+3+Livestock"
            ],
            features: [
                "Fertile soil",
                "Water access",
                "Good road connectivity",
                "Suitable for multiple crops"
            ]
        },
        {
            id: 4,
            title: "Residential Plot in Dodoma",
            price: "TZS 25,000,000",
            location: "Kikuyu South, Dodoma",
            size: "400 sqm",
            description: "Well-located residential plot in a developing area of Dodoma. Close to amenities and with potential for property value appreciation.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+4+Residential",
                "https://via.placeholder.com/800x600?text=Plot+4+Neighborhood",
                "https://via.placeholder.com/800x600?text=Plot+4+Map"
            ],
            features: [
                "Developing area",
                "Near amenities",
                "Good investment potential",
                "Clear title deed"
            ]
        },
        {
            id: 5,
            title: "Commercial Land in Mwanza",
            price: "TZS 80,000,000",
            location: "Ilemela, Mwanza",
            size: "1200 sqm",
            description: "Prime commercial land suitable for retail, office, or mixed-use development. High traffic area with excellent visibility.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+5+Commercial",
                "https://via.placeholder.com/800x600?text=Plot+5+Traffic",
                "https://via.placeholder.com/800x600?text=Plot+5+Location"
            ],
            features: [
                "High traffic location",
                "Commercial zoning",
                "Near business district",
                "Infrastructure ready"
            ]
        },
        {
            id: 6,
            title: "Luxury Villa Plot in Dar es Salaam",
            price: "TZS 200,000,000",
            location: "Msasani, Dar es Salaam",
            size: "1000 sqm",
            description: "Exclusive luxury villa plot in one of Dar es Salaam's most prestigious neighborhoods. Perfect for high-end residential development.",
            images: [
                "https://via.placeholder.com/800x600?text=Plot+6+Luxury",
                "https://via.placeholder.com/800x600?text=Plot+6+Neighborhood",
                "https://via.placeholder.com/800x600?text=Plot+6+Views"
            ],
            features: [
                "Prestigious location",
                "High-end neighborhood",
                "Sea views potential",
                "Exclusive community"
            ]
        }
    ];
    
    // Find the listing by ID
    const listing = allListings.find(item => item.id === listingId);
    
    if (!listing) {
        propertyDetailContainer.innerHTML = `
            <div class="text-center py-10">
                <h2>Property Not Found</h2>
                <p>The requested property details are not available.</p>
                <a href="listings.html" class="btn-primary">Back to Listings</a>
            </div>
        `;
        return;
    }
    
    // Create and display property details
    propertyDetailContainer.innerHTML = `
        <div class="property-detail-wrapper">
            <div class="property-images">
                <div class="main-image">
                    <img src="${listing.images[0]}" alt="${listing.title}">
                </div>
                <div class="thumbnail-images">
                    ${listing.images.map((img, index) => `
                        <img src="${img}" alt="${listing.title} ${index + 1}" 
                             onclick="changeMainImage(this.src)" 
                             class="${index === 0 ? 'active' : ''}">
                    `).join('')}
                </div>
            </div>
            
            <div class="property-info">
                <h1>${listing.title}</h1>
                <div class="property-meta">
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${listing.location}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-ruler-combined"></i>
                        <span>${listing.size}</span>
                    </div>
                    <div class="meta-item price">
                        <i class="fas fa-tag"></i>
                        <span>${listing.price}</span>
                    </div>
                </div>
                
                <div class="property-description">
                    <h2>Description</h2>
                    <p>${listing.description}</p>
                </div>
                
                <div class="property-features">
                    <h2>Features</h2>
                    <ul class="features-list">
                        ${listing.features.map(feature => `
                            <li><i class="fas fa-check"></i> ${feature}</li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="property-actions">
                    <a href="tel:0658200422" class="btn-primary btn-block">
                        <i class="fas fa-phone"></i> Call Agent
                    </a>
                    <a href="https://wa.me/0658200422" class="btn-secondary btn-block" target="_blank">
                        <i class="fab fa-whatsapp"></i> WhatsApp Agent
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Initialize map (simplified version)
    initMap(listing.location);
});

// Function to change main image when thumbnail is clicked
function changeMainImage(src) {
    const mainImage = document.querySelector('.property-images .main-image img');
    if (mainImage) {
        mainImage.src = src;
        
        // Update active thumbnail
        const thumbnails = document.querySelectorAll('.thumbnail-images img');
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        const clickedThumb = Array.from(thumbnails).find(thumb => thumb.src === src);
        if (clickedThumb) {
            clickedThumb.classList.add('active');
        }
    }
}

// Simplified map initialization function
function initMap(location) {
    // In a real implementation, this would use Google Maps API
    // For now, we'll just show a placeholder
    const mapContainer = document.createElement('div');
    mapContainer.innerHTML = `
        <div class="property-map">
            <div class="map-placeholder">
                <h3>Map View</h3>
                <p>Location: ${location}</p>
                <p>In a real implementation, this would show an interactive Google Map</p>
                <button onclick="loadFullMap()" class="btn-primary mt-3">
                    View Full Map
                </button>
            </div>
        </div>
    `;
    
    // Insert map after property info
    const propertyInfo = document.querySelector('.property-info');
    if (propertyInfo) {
        propertyInfo.insertAdjacentElement('afterend', mapContainer);
    }
}

// Function to load full map (placeholder)
function loadFullMap() {
    alert('In a real implementation, this would open a full-screen Google Map view');
}