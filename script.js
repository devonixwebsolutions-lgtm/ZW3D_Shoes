// Product Data
const shoes = [
    {
        id: 1,
        name: 'AeroMax Pro',
        price: 299,
        category: 'Running',
        color: 'Ocean Blue',
        rating: 4.8,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
        description: 'Revolutionary cushioning technology for ultimate comfort',
        features: ['3D Printed Sole', 'Breathable Mesh', 'Smart Fit']
    },
    {
        id: 2,
        name: 'UrbanFlex Elite',
        price: 249,
        category: 'Casual',
        color: 'Slate Gray',
        rating: 4.9,
        reviews: 189,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80',
        description: 'Perfect blend of style and everyday comfort',
        features: ['Eco-Friendly', 'Memory Foam', 'All-Day Comfort']
    },
    {
        id: 3,
        name: 'TrailBlazer X',
        price: 329,
        category: 'Outdoor',
        color: 'Forest Green',
        rating: 4.7,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&q=80',
        description: 'Conquer any terrain with confidence',
        features: ['Waterproof', 'Grip Technology', '3D Support']
    },
    {
        id: 4,
        name: 'SprintCore',
        price: 279,
        category: 'Sports',
        color: 'Crimson Red',
        rating: 4.6,
        reviews: 201,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
        description: 'Engineered for peak performance',
        features: ['Lightweight', 'Energy Return', 'Responsive']
    },
    {
        id: 5,
        name: 'CloudWalk Luxe',
        price: 349,
        category: 'Premium',
        color: 'Pearl White',
        rating: 5.0,
        reviews: 312,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80',
        description: 'Walk on clouds with our premium collection',
        features: ['Premium Leather', 'Handcrafted', 'Limited Edition']
    },
    {
        id: 6,
        name: 'NeonPulse',
        price: 269,
        category: 'Lifestyle',
        color: 'Electric Pink',
        rating: 4.8,
        reviews: 178,
        image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&q=80',
        description: 'Bold design meets modern technology',
        features: ['LED Accents', 'Smart Tech', 'Vibrant Colors']
    }
];

// State Management
let cart = [];
let favorites = [];
let currentPage = 'home';
let currentFilter = 'All';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load featured products
    loadFeaturedProducts();
    
    // Load all products
    loadAllProducts();
    
    // Setup scroll effects
    setupScrollEffects();
    
    // Setup menu toggle
    setupMenuToggle();
    
    // Load saved state from localStorage
    loadState();
    
    // Update badge counts
    updateBadges();
}

// Navigation Functions
function navigateTo(page) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(p => p.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(page + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    currentPage = page;
}

// Product Functions
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const featuredShoes = shoes.slice(0, 3);
    container.innerHTML = featuredShoes.map((shoe, index) => createProductCard(shoe, index)).join('');
}

function loadAllProducts(filter = 'All') {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    const filteredShoes = filter === 'All' 
        ? shoes 
        : shoes.filter(shoe => shoe.category === filter);
    
    container.innerHTML = filteredShoes.map((shoe, index) => createProductCard(shoe, index, true)).join('');
}

function createProductCard(shoe, index, showBadge = false) {
    const isFavorite = favorites.includes(shoe.id);
    
    return `
        <div class="product-card-3d" style="animation-delay: ${index * 0.1}s">
            <div class="product-image-3d">
                <img src="${shoe.image}" alt="${shoe.name}" class="product-img" />
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${shoe.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                ${showBadge ? `<div class="product-badge">${shoe.category}</div>` : ''}
            </div>
            <div class="product-info">
                ${!showBadge ? `<div class="product-category">${shoe.category}</div>` : ''}
                <h3 class="product-name">${shoe.name}</h3>
                <div class="product-rating">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${shoe.rating}</span>
                    <span class="reviews">(${shoe.reviews} reviews)</span>
                </div>
                <p class="product-desc">${shoe.description}</p>
                <div class="product-features">
                    ${shoe.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">$${shoe.price}</span>
                    <button class="btn-add-cart" onclick="addToCart(${shoe.id})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Cart Functions
function addToCart(shoeId) {
    const shoe = shoes.find(s => s.id === shoeId);
    if (shoe) {
        cart.push(shoe);
        updateBadges();
        saveState();
        showNotification(`${shoe.name} added to cart!`);
    }
}

function toggleFavorite(shoeId) {
    const index = favorites.indexOf(shoeId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(shoeId);
    }
    
    updateBadges();
    saveState();
    
    // Reload products to update favorite buttons
    if (currentPage === 'home') {
        loadFeaturedProducts();
    } else if (currentPage === 'shop') {
        loadAllProducts(currentFilter);
    }
}

// Filter Functions
function filterProducts(category) {
    currentFilter = category;
    loadAllProducts(category);
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === category) {
            btn.classList.add('active');
        }
    });
}

// Badge Update
function updateBadges() {
    const cartCount = document.getElementById('cartCount');
    const favCount = document.getElementById('favCount');
    
    if (cartCount) {
        if (cart.length > 0) {
            cartCount.textContent = cart.length;
            cartCount.style.display = 'block';
        } else {
            cartCount.style.display = 'none';
        }
    }
    
    if (favCount) {
        if (favorites.length > 0) {
            favCount.textContent = favorites.length;
            favCount.style.display = 'block';
        } else {
            favCount.style.display = 'none';
        }
    }
}

// Scroll Effects
function setupScrollEffects() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Parallax effect for hero content
        const heroContent = document.getElementById('heroContent');
        if (heroContent && currentPage === 'home') {
            const scrolled = window.pageYOffset;
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - scrolled / 500;
        }
        
        lastScroll = currentScroll;
    });
}

// Menu Toggle
function setupMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--gradient-1);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideInUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                transform: translateY(100px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        @keyframes slideOutDown {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(100px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// Form Handler
function handleContactSubmit(event) {
    event.preventDefault();
    showNotification('Thank you! We will get back to you soon.');
    event.target.reset();
}

// Local Storage
function saveState() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function loadState() {
    const savedCart = localStorage.getItem('cart');
    const savedFavorites = localStorage.getItem('favorites');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
}

// Smooth Scroll for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});