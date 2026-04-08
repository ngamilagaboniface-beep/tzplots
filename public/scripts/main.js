// Language toggle functionality
function toggleLanguage() {
    const currentLang = document.documentElement.lang;
    if (currentLang === 'en') {
        document.documentElement.lang = 'sw';
        document.body.classList.add('swahili');
        // In a real implementation, you would load Swahili translations here
        alert('Swahili language selected (translations would be loaded in production)');
    } else {
        document.documentElement.lang = 'en';
        document.body.classList.remove('swahili');
        // In a real implementation, you would load English translations here
        alert('English language selected');
    }
}

// Simple mobile menu toggle (for responsive design)
document.addEventListener('DOMContentLoaded', function() {
    // This would be implemented with a hamburger menu in a full responsive design
    console.log('Website loaded successfully');
    
    // Add some sample listings for demonstration
    const listingsGrid = document.querySelector('.listings-grid');
    if (listingsGrid) {
        // Sample listings data
        const sampleListings = [
            {
                id: 1,
                title: "Prime Plot in Dar es Salaam",
                price: "TZS 45,000,000",
                location: "Mbezi Luis, Dar es Salaam",
                size: "500 sqm",
                image: "https://via.placeholder.com/400x300?text=Plot+1"
            },
            {
                id: 2,
                title: "Beachfront Land in Zanzibar",
                price: "TZS 120,000,000",
                location: "Nungwi, Zanzibar",
                size: "800 sqm",
                image: "https://via.placeholder.com/400x300?text=Plot+2"
            },
            {
                id: 3,
                title: "Agricultural Land in Arusha",
                price: "TZS 30,000,000",
                location: "Arusha Rural, Arusha",
                size: "2 acres",
                image: "https://via.placeholder.com/400x300?text=Plot+3"
            },
            {
                id: 4,
                title: "Residential Plot in Dodoma",
                price: "TZS 25,000,000",
                location: "Kikuyu South, Dodoma",
                size: "400 sqm",
                image: "https://via.placeholder.com/400x300?text=Plot+4"
            }
        ];
        
        // Generate listing cards
        sampleListings.forEach(listing => {
            const card = document.createElement('div');
            card.className = 'listing-card';
            card.innerHTML = `
                <div class="listing-image">
                    <img src="${listing.image}" alt="${listing.title}">
                </div>
                <div class="listing-info">
                    <h3>${listing.title}</h3>
                    <p><strong>Location:</strong> ${listing.location}</p>
                    <p><strong>Size:</strong> ${listing.size}</p>
                    <p class="listing-price">${listing.price}</p>
                    <div class="listing-actions">
                        <a href="listing-details.html?id=${listing.id}" class="btn-view">View Details</a>
                        <a href="tel:0658200422" class="btn-contact">Contact Agent</a>
                    </div>
                </div>
            `;
            listingsGrid.appendChild(card);
        });
    }
});