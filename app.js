/**
 * Ariv's Store - E-commerce Product Page
 * Features: Sorting, Filtering, Dynamic Product Rendering
 */

// ========================================
// Product Data (20+ Products, 4 Categories)
// ========================================
const products = [
    // Electronics Category (5 products)
    {
        id: 1,
        name: "Premium Wireless Headphones Pro",
        price: 24899,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        badge: "new"
    },
    {
        id: 2,
        name: "Ultra HD Smart Monitor 32\"",
        price: 45649,
        rating: 4,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 3,
        name: "Mechanical Gaming Keyboard RGB",
        price: 15769,
        rating: 5,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 4,
        name: "Wireless Charging Dock Station",
        price: 6639,
        rating: 4,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400&h=400&fit=crop",
        badge: "sale"
    },
    {
        id: 5,
        name: "Smart Fitness Tracker Watch",
        price: 20749,
        rating: 4,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        badge: null
    },

    // Fashion Category (5 products)
    {
        id: 6,
        name: "Designer Leather Jacket Classic",
        price: 33199,
        rating: 5,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 7,
        name: "Premium Cotton Hoodie",
        price: 7469,
        rating: 4,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
        badge: "new"
    },
    {
        id: 8,
        name: "Slim Fit Denim Jeans",
        price: 10789,
        rating: 4,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 9,
        name: "Luxury Cashmere Sweater",
        price: 21579,
        rating: 5,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 10,
        name: "Classic White Sneakers",
        price: 12449,
        rating: 4,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop",
        badge: "sale"
    },

    // Home & Living Category (5 products)
    {
        id: 11,
        name: "Modern Minimalist Desk Lamp",
        price: 9959,
        rating: 5,
        category: "home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 12,
        name: "Handcrafted Ceramic Vase Set",
        price: 7469,
        rating: 4,
        category: "home",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 13,
        name: "Luxury Scented Candle Collection",
        price: 4979,
        rating: 5,
        category: "home",
        image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop",
        badge: "new"
    },
    {
        id: 14,
        name: "Premium Throw Blanket",
        price: 6639,
        rating: 4,
        category: "home",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 15,
        name: "Artisan Coffee Table Book Set",
        price: 4149,
        rating: 3,
        category: "home",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
        badge: null
    },

    // Accessories Category (5 products)
    {
        id: 16,
        name: "Premium Leather Wallet",
        price: 8299,
        rating: 5,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 17,
        name: "Designer Sunglasses",
        price: 16599,
        rating: 4,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 18,
        name: "Luxury Leather Belt",
        price: 10789,
        rating: 4,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        badge: "sale"
    },
    {
        id: 19,
        name: "Classic Automatic Watch",
        price: 49799,
        rating: 5,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
        badge: "new"
    },
    {
        id: 20,
        name: "Italian Leather Messenger Bag",
        price: 29049,
        rating: 5,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
        badge: null
    }
];

// ========================================
// DOM Elements
// ========================================
const productsGrid = document.getElementById('productsGrid');
const productCount = document.getElementById('productCount');
const categoryFilter = document.getElementById('categoryFilter');
const sortBy = document.getElementById('sortBy');
const noProducts = document.getElementById('noProducts');
const cartCount = document.querySelector('.cart-count');

// ========================================
// State
// ========================================
let currentCategory = 'all';
let currentSort = 'default';
let cartItems = 0;

// ========================================
// Helper Functions
// ========================================

/**
 * Generate star rating HTML
 */
function generateStars(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        starsHTML += `<span class="star ${i <= rating ? 'filled' : ''}">★</span>`;
    }
    return starsHTML;
}

/**
 * Format price with currency
 */
function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

/**
 * Get category display name
 */
function getCategoryDisplayName(category) {
    const names = {
        electronics: 'Electronics',
        fashion: 'Fashion',
        home: 'Home & Living',
        accessories: 'Accessories'
    };
    return names[category] || category;
}

/**
 * Create product card HTML
 */
function createProductCard(product) {
    const badgeHTML = product.badge
        ? `<span class="product-badge ${product.badge}">${product.badge}</span>`
        : '';

    return `
        <article class="product-card" data-id="${product.id}">
            <div class="product-image-wrapper">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    class="product-image"
                    loading="lazy"
                >
                ${badgeHTML}
                <button class="product-wishlist" aria-label="Add to wishlist">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
            </div>
            <div class="product-content">
                <span class="product-category">${getCategoryDisplayName(product.category)}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-value">(${product.rating}.0)</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="product-add-btn" aria-label="Add to cart" data-id="${product.id}">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </button>
                </div>
            </div>
        </article>
    `;
}

// ========================================
// Filter & Sort Functions
// ========================================

/**
 * Filter products by category
 */
function filterProducts(products, category) {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

/**
 * Sort products by criteria
 */
function sortProducts(products, sortType) {
    const sortedProducts = [...products];

    switch (sortType) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'rating-asc':
            sortedProducts.sort((a, b) => a.rating - b.rating);
            break;
        case 'rating-desc':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Default sorting - keep original order
            break;
    }

    return sortedProducts;
}

// ========================================
// Render Function
// ========================================

/**
 * Render products to the grid
 */
function renderProducts() {
    // Apply filters and sorting
    let filteredProducts = filterProducts(products, currentCategory);
    filteredProducts = sortProducts(filteredProducts, currentSort);

    // Update product count
    productCount.textContent = filteredProducts.length;

    // Show/hide no products message
    if (filteredProducts.length === 0) {
        productsGrid.classList.add('hidden');
        noProducts.classList.remove('hidden');
        return;
    }

    productsGrid.classList.remove('hidden');
    noProducts.classList.add('hidden');

    // Generate HTML for all products
    const productsHTML = filteredProducts.map(createProductCard).join('');

    // Update the grid
    productsGrid.innerHTML = productsHTML;

    // Re-attach event listeners for add to cart buttons
    attachAddToCartListeners();
}

// ========================================
// Event Handlers
// ========================================

/**
 * Handle category filter change
 */
function handleCategoryChange(event) {
    currentCategory = event.target.value;
    renderProducts();
}

/**
 * Handle sort change
 */
function handleSortChange(event) {
    currentSort = event.target.value;
    renderProducts();
}

/**
 * Attach event listeners to add to cart buttons
 */
function attachAddToCartListeners() {
    const addButtons = document.querySelectorAll('.product-add-btn');
    addButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    const wishlistButtons = document.querySelectorAll('.product-wishlist');
    wishlistButtons.forEach(button => {
        button.addEventListener('click', handleWishlist);
    });
}

/**
 * Handle add to cart click
 */
function handleAddToCart(event) {
    event.preventDefault();
    cartItems++;
    cartCount.textContent = cartItems;

    // Add visual feedback
    const button = event.currentTarget;
    button.style.transform = 'scale(1.2)';
    button.style.background = '#10b981';

    setTimeout(() => {
        button.style.transform = '';
        button.style.background = '';
    }, 300);
}

/**
 * Handle wishlist click
 */
function handleWishlist(event) {
    event.preventDefault();
    const button = event.currentTarget;
    button.style.background = '#ef4444';
    button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
    `;
}

// ========================================
// Initialization
// ========================================

/**
 * Initialize the application
 */
function init() {
    // Render initial products
    renderProducts();

    // Attach event listeners
    categoryFilter.addEventListener('change', handleCategoryChange);
    sortBy.addEventListener('change', handleSortChange);
}

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', init);
