// Listings filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    const listingsGrid = document.getElementById('listings-grid');
    const noResults = document.getElementById('no-results');
    const applyFiltersBtn = document.getElementById('apply-filters');
    const resetFiltersBtn = document.getElementById('reset-filters');
    
    // Sample listings data (in a real app, this would come from an API)
    const allListings = [
        {
            id: 1,
            title: "Prime Plot in Dar es Salaam",
            price: "TZS 45,000,000",
            location: "Mbezi Luis, Dar es Salaam",
            size: "500 sqm",
            image: "https://via.placeholder.com/400x300?text=Plot+1",
            priceNum: 45000000,
            sizeNum: 500
        },
        {
            id: 2,
            title: "Beachfront Land in Zanzibar",
            price: "TZS 120,000,000",
            location: "Nungwi, Zanzibar",
            size: "800 sqm",
            image: "https://via.placeholder.com/400x300?text=Plot+2",
            priceNum: 120000000,
            sizeNum: 800
        },
        {
            id: 3,
            title: "Agricultural Land in Arusha",
            price: "TZS 30,000,000",
            location: "Arusha Rural, Arusha",
            size: "2 acres",
            image: "https://via.placeholder.com/400x300?text=Plot+3",
            priceNum: 30000000,
            sizeNum: 8094 // 2 acres in sqm
        },
        {
            id: 4,
            title: "Residential Plot in Dodoma",
            price: "TZS 25,000,000",
            location: "Kikuyu South, Dodoma",
            size: "400 sqm",
            image: "https://via.placeholder.com/400x300?text=Plot+4",
            priceNum: 25000000,
            sizeNum: 400
        },
        {
            id: 5,
            title: "Commercial Land in Mwanza",
            price: "TZS 80,000,000",
            location: "Ilemela, Mwanza",
            size: "1200 sqm",
            image: "https://via.placeholder.com/400x300?text=Plot+5",
            priceNum: 80000000,
            sizeNum: 1200
        },
        {
            id: 6,
            title: "Luxury Villa Plot in Dar es Salaam",
            price: "TZS 200,000,000",
            location: "Msasani, Dar es Salaam",
            size: "1000 sqm",
            image: "https://via.placeholder.com/400x300?text=Plot+6",
            priceNum: 200000000,
            sizeNum: 1000
        }
    ];
    
    // Display listings function
    function displayListings(listings) {
        // Clear the grid
        listingsGrid.innerHTML = '';
        
        if (listings.length === 0) {
            noResults.style.display = 'block';
            return;
        }
        
        noResults.style.display = 'none';
        
        // Create and append listing cards
        listings.forEach(listing => {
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
    
    // Filter listings function
    function filterListings() {
        const locationFilter = document.getElementById('location').value;
        const priceFilter = document.getElementById('price').value;
        const sizeFilter = document.getElementById('size').value;
        
        const filteredListings = allListings.filter(listing => {
            // Location filter
            if (locationFilter && !listing.location.toLowerCase().includes(locationFilter)) {
                return false;
            }
            
            // Price filter
            if (priceFilter) {
                let priceMatch = false;
                switch(priceFilter) {
                    case '0-20m':
                        priceMatch = listing.priceNum < 20000000;
                        break;
                    case '20m-50m':
                        priceMatch = listing.priceNum >= 20000000 && listing.priceNum < 50000000;
                        break;
                    case '50m-100m':
                        priceMatch = listing.priceNum >= 50000000 && listing.priceNum < 100000000;
                        break;
                    case '100m-200m':
                        priceMatch = listing.priceNum >= 100000000 && listing.priceNum < 200000000;
                        break;
                    case '200m':
                        priceMatch = listing.priceNum >= 200000000;
                        break;
                    default:
                        priceMatch = true;
                }
                if (!priceMatch) return false;
            }
            
            // Size filter
            if (sizeFilter) {
                let sizeMatch = false;
                switch(sizeFilter) {
                    case '0-500':
                        sizeMatch = listing.sizeNum < 500;
                        break;
                    case '500-1000':
                        sizeMatch = listing.sizeNum >= 500 && listing.sizeNum < 1000;
                        break;
                    case '1000-2000':
                        sizeMatch = listing.sizeNum >= 1000 && listing.sizeNum < 2000;
                        break;
                    case '2000':
                        sizeMatch = listing.sizeNum >= 2000;
                        break;
                    default:
                        sizeMatch = true;
                }
                if (!sizeMatch) return false;
            }
            
            return true;
        });
        
        displayListings(filteredListings);
    }
    
    // Event listeners
    applyFiltersBtn.addEventListener('click', filterListings);
    resetFiltersBtn.addEventListener('click', function() {
        document.getElementById('location').value = '';
        document.getElementById('price').value = '';
        document.getElementById('size').value = '';
        displayListings(allListings);
    });
    
    // Initial display
    displayListings(allListings);
});