document.addEventListener('DOMContentLoaded', () => {
    // 🛑 CRITICAL FIX: Identify the page type using the data-page attribute on the body.
    const body = document.querySelector('body');
    const pageType = body ? body.getAttribute('data-page') : '';

    // If we are on the 'landing' page (index.html), we run the visibility script 
    // and STOP the product filtering logic from executing.
    if (pageType === 'landing') { 
        // --- VISIBILITY SCRIPT FOR CATEGORY CARDS ---
        // Your CSS sets category-card to opacity: 0. This script adds the 'in-view'
        // class to trigger the fade-in animation, making them visible.
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('in-view');
            }, 100 * index); // Stagger the animation slightly
        });
        // ------------------------------------------

        return; // STOP filter script execution on the index page.
    }
    
    // ------------------------------------------------------------------
    // --- The rest of the product filtering script starts here ONLY for product pages ---
    // (This part will only run if pageType is NOT 'landing', e.g., 'product-list-simple')
    // ------------------------------------------------------------------
    
    // Select filter elements (they are expected to exist on product pages)
    const searchInput = document.getElementById('product-search');
    const priceFilter = document.getElementById('price-filter');
    const ratingFilter = document.getElementById('rating-filter');
    const productCards = document.querySelectorAll('.product-card');

    const applyFilters = () => {
        // Use optional chaining (?) for safety in case an input is missing
        const searchTerm = searchInput?.value?.toLowerCase()?.trim() || '';
        const selectedPriceRange = priceFilter?.value || 'all';
        const minimumRating = parseInt(ratingFilter?.value) || 0; 
        
        productCards.forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            const price = parseInt(card.getAttribute('data-price'));
            const rating = parseInt(card.getAttribute('data-rating'));
            
            const matchesSearch = name.includes(searchTerm);
            let matchesPrice = false;

            // PRICE THRESHOLDS MATCHING YOUR HTML OPTIONS (₹3,000 and ₹6,000)
            switch (selectedPriceRange) {
                case 'all':
                    matchesPrice = true;
                    break;
                case 'low': // Under ₹3,000
                    matchesPrice = (price < 3000); 
                    break;
                case 'mid': // ₹3,000 - ₹6,000
                    matchesPrice = (price >= 3000 && price <= 6000); 
                    break;
                case 'high': // Over ₹6,000
                    matchesPrice = (price > 6000); 
                    break;
            }
            
            const matchesRating = (rating >= minimumRating);

            if (matchesSearch && matchesPrice && matchesRating) {
                // Show the card
                card.style.display = 'block'; 
                card.classList.remove('hidden-by-filter');
            } else {
                // Hide the card
                card.style.display = 'none'; 
                card.classList.add('hidden-by-filter');
            }
        });
    };

    // Attach listeners only if elements exist
    searchInput?.addEventListener('keyup', applyFilters);
    priceFilter?.addEventListener('change', applyFilters);
    ratingFilter?.addEventListener('change', applyFilters);
    
    // Initial filter application
    applyFilters(); 
    
    // Animation for initial load of product cards
    productCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('animated');
        }, 100 * index);
    });
});