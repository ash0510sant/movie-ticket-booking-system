// Movie data
const movies = [
    {
        id: 'jurassic',
        title: 'Jurassic World',
        screen: 'Platinum',
        price: 15,
        emoji: '🦕',
        rating: 4.5,
        genre: ['adventure', 'action'],
        language: 'english',
        time: 'morning'
    },
    {
        id: 'vikram',
        title: 'Vikram',
        screen: 'Gold',
        price: 10,
        emoji: '🎭',
        rating: 4.2,
        genre: ['action', 'thriller'],
        language: 'hindi',
        time: 'night'
    },
    {
        id: 'firestarter',
        title: 'Firestarter',
        screen: 'Silver',
        price: 5,
        emoji: '🔥',
        rating: 3.8,
        genre: ['thriller', 'scifi'],
        language: 'english',
        time: 'morning'
    },
    {
        id: 'spiderman',
        title: 'Spider-Man',
        screen: 'Premium',
        price: 12,
        emoji: '🕷️',
        rating: 4.7,
        genre: ['action', 'adventure'],
        language: 'english',
        time: 'night'
    },
    {
        id: 'batman',
        title: 'The Batman',
        screen: 'IMAX',
        price: 18,
        emoji: '🦇',
        rating: 4.6,
        genre: ['action', 'thriller'],
        language: 'english',
        time: 'night'
    },
    {
        id: 'thor',
        title: 'Thor: Love & Thunder',
        screen: 'Gold',
        price: 14,
        emoji: '⚡',
        rating: 4.3,
        genre: ['action', 'comedy'],
        language: 'english',
        time: 'morning'
    }
];

// State management
let cart = [];
let selectedMovie = null;
let filteredMovies = [...movies];
let currentFilters = {
    categories: [],
    languages: [],
    time: '',
    search: ''
};

// DOM elements
const movieGrid = document.querySelector('.movie-grid');
const searchInput = document.querySelector('.search-bar');
const cartIcon = document.querySelector('.header-icons span:first-child');
const applyFiltersBtn = document.querySelector('.apply-filters');
const clearFiltersBtn = document.querySelector('.clear-filters');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    renderMovies(filteredMovies);
    updateCartDisplay();
    createNotificationContainer();
    createModal();
});

// Event listeners
function initializeEventListeners() {
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', handleSearch);
        }
    }

    // Filter functionality
    document.querySelectorAll('.filter-option input').forEach(input => {
        input.addEventListener('change', handleFilterChange);
    });

    // Apply filters button
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }

    // Clear filters button
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }

    // Navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Featured movie actions
    document.querySelectorAll('.featured-actions .btn').forEach(btn => {
        btn.addEventListener('click', handleFeaturedMovieAction);
    });

    // Cart icon
    if (cartIcon) {
        cartIcon.addEventListener('click', showCart);
    }

    // Profile icon
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
        profilePic.addEventListener('click', showProfile);
    }

    // Logo click
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            clearFilters();
            showNotification('Welcome back to M4You!');
        });
    }
}

// Search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    currentFilters.search = searchTerm;
    
    filteredMovies = movies.filter(movie => {
        return movie.title.toLowerCase().includes(searchTerm) ||
               movie.genre.some(g => g.toLowerCase().includes(searchTerm));
    });
    
    applyAllFilters();
}

// Filter handling
function handleFilterChange(event) {
    const input = event.target;
    const filterId = input.id;
    const isChecked = input.checked;
    
    // Handle category filters
    if (['adventure', 'action', 'animation', 'comedy', 'scifi', 'thriller', 'history', 'documentary', 'fantasy'].includes(filterId)) {
        if (isChecked) {
            currentFilters.categories.push(filterId);
        } else {
            currentFilters.categories = currentFilters.categories.filter(cat => cat !== filterId);
        }
    }
    
    // Handle language filters
    if (['english', 'spanish', 'hindi'].includes(filterId)) {
        if (isChecked) {
            currentFilters.languages.push(filterId);
        } else {
            currentFilters.languages = currentFilters.languages.filter(lang => lang !== filterId);
        }
    }
    
    // Handle time filters
    if (['morning', 'night'].includes(filterId)) {
        currentFilters.time = isChecked ? filterId : '';
    }
    
    // Show visual feedback
    input.parentElement.style.transform = 'scale(1.05)';
    setTimeout(() => {
        input.parentElement.style.transform = 'scale(1)';
    }, 150);
}

// Apply all filters
function applyFilters() {
    applyAllFilters();
    showNotification(`Applied filters. Found ${filteredMovies.length} movies.`);
    
    // Visual feedback for apply button
    applyFiltersBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        applyFiltersBtn.style.transform = 'scale(1)';
    }, 150);
}

function applyAllFilters() {
    filteredMovies = movies.filter(movie => {
        // Search filter
        if (currentFilters.search) {
            const matchesSearch = movie.title.toLowerCase().includes(currentFilters.search) ||
                                movie.genre.some(g => g.toLowerCase().includes(currentFilters.search));
            if (!matchesSearch) return false;
        }
        
        // Category filter
        if (currentFilters.categories.length > 0) {
            const matchesCategory = movie.genre.some(g => currentFilters.categories.includes(g));
            if (!matchesCategory) return false;
        }
        
        // Language filter
        if (currentFilters.languages.length > 0) {
            if (!currentFilters.languages.includes(movie.language)) return false;
        }
        
        // Time filter
        if (currentFilters.time) {
            if (movie.time !== currentFilters.time) return false;
        }
        
        return true;
    });
    
    renderMovies(filteredMovies);
}

// Clear all filters
function clearFilters() {
    currentFilters = {
        categories: [],
        languages: [],
        time: '',
        search: ''
    };
    
    // Reset all checkboxes and radio buttons
    document.querySelectorAll('.filter-option input').forEach(input => {
        input.checked = false;
    });
    
    // Clear search input
    if (searchInput) {
        searchInput.value = '';
    }
    
    filteredMovies = [...movies];
    renderMovies(filteredMovies);
    showNotification('All filters cleared!');
}

// Render movies
function renderMovies(moviesToRender) {
    if (!movieGrid) return;
    
    if (moviesToRender.length === 0) {
        movieGrid.innerHTML = `
            <div class="no-movies">
                <h3>No movies found</h3>
                <p>Try adjusting your filters or search terms.</p>
            </div>
        `;
        return;
    }
    
    movieGrid.innerHTML = moviesToRender.map(movie => `
        <div class="movie-card ${selectedMovie === movie.id ? 'selected' : ''}" 
             onclick="selectMovie('${movie.id}')" 
             data-movie-id="${movie.id}">
            <div class="movie-poster">${movie.emoji}</div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-details">
                    Screen • ${movie.screen}
                    <div class="movie-rating">
                        ⭐ ${movie.rating}
                    </div>
                </div>
                <div class="movie-price">
                    <span class="price">$${movie.price}</span>
                    <button class="buy-btn" onclick="addToCart(event, '${movie.id}')">
                        Buy Tickets
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Movie selection
function selectMovie(movieId) {
    // Remove previous selection
    document.querySelectorAll('.movie-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to clicked movie
    const movieCard = document.querySelector(`[data-movie-id="${movieId}"]`);
    if (movieCard) {
        movieCard.classList.add('selected');
        selectedMovie = movieId;
        
        const movie = movies.find(m => m.id === movieId);
        if (movie) {
            showNotification(`Selected: ${movie.title}`);
        }
    }
}

// Add to cart
function addToCart(event, movieId) {
    event.stopPropagation();
    
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    // Check if movie already in cart
    const existingItem = cart.find(item => item.id === movieId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...movie,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`Added ${movie.title} to cart!`);
    
    // Visual feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1000);
}

// Update cart display
function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Remove existing cart count
    const existingCount = document.querySelector('.cart-count');
    if (existingCount) {
        existingCount.remove();
    }
    
    // Add new cart count if items exist
    if (cartCount > 0 && cartIcon) {
        const countElement = document.createElement('div');
        countElement.className = 'cart-count';
        countElement.textContent = cartCount;
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(countElement);
    }
}

// Navigation handling
function handleNavigation(event) {
    event.preventDefault();
    
    // Remove active class from all links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    event.target.classList.add('active');
    
    const section = event.target.textContent.toLowerCase();
    showNotification(`Navigated to ${section.charAt(0).toUpperCase() + section.slice(1)}`);
}

// Featured movie actions
function handleFeaturedMovieAction(event) {
    event.preventDefault();
    
    const action = event.target.textContent;
    
    if (action.includes('Book')) {
        showNotification('Booking Avatar: The Way of Water...');
        // Add Avatar to cart
        cart.push({
            id: 'avatar',
            title: 'Avatar: The Way of Water',
            price: 20,
            screen: 'IMAX',
            quantity: 1,
            emoji: '🌊'
        });
        updateCartDisplay();
    } else if (action.includes('Trailer')) {
        showNotification('Playing Avatar trailer...');
        // Here you could open a video modal
    }
}

// Show cart
function showCart() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const cartItems = cart.map(item => 
        `${item.title} (${item.quantity}x) - $${item.price * item.quantity}`
    ).join('\n');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    showModal('Shopping Cart', `
        <div class="cart-items">
            ${cart.map(item => `
                <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #333;">
                    <div>
                        <strong>${item.title}</strong><br>
                        <small>${item.screen} • Qty: ${item.quantity}</small>
                    </div>
                    <div style="text-align: right;">
                        <strong>$${item.price * item.quantity}</strong><br>
                        <button onclick="removeFromCart('${item.id}')" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 12px;">Remove</button>
                    </div>
                </div>
            `).join('')}
            <div style="padding: 20px 0; text-align: center;">
                <h3>Total: $${total}</h3>
                <button onclick="checkout()" style="background: linear-gradient(45deg, #d4af37, #b8941f); color: black; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer; font-weight: bold; margin-top: 10px;">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `);
}

// Remove from cart
function removeFromCart(movieId) {
    cart = cart.filter(item => item.id !== movieId);
    updateCartDisplay();
    showNotification('Item removed from cart');
    
    // Refresh cart modal if open
    const modal = document.querySelector('.modal');
    if (modal && modal.classList.contains('show')) {
        showCart();
    }
}

// Checkout
function checkout() {
    showNotification('Redirecting to payment...');
    closeModal();
    
    setTimeout(() => {
        showNotification('Payment successful! Enjoy your movies!');
        cart = [];
        updateCartDisplay();
    }, 2000);
}

// Show profile
function showProfile() {
    showModal('User Profile', `
        <div class="profile-info">
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="width: 80px; height: 80px; border-radius: 50%; background: #d4af37; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold; color: black; margin: 0 auto 10px;">U</div>
                <h3>User Profile</h3>
            </div>
            <div style="text-align: left;">
                <p><strong>Name:</strong> Movie Lover</p>
                <p><strong>Email:</strong> user@m4you.com</p>
                <p><strong>Member Since:</strong> January 2024</p>
                <p><strong>Movies Watched:</strong> 25</p>
                <p><strong>Favorite Genre:</strong> Action</p>
            </div>
            <div style="text-align: center; margin-top: 20px;">
                <button onclick="logout()" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 20px; cursor: pointer;">
                    Logout
                </button>
            </div>
        </div>
    `);
}

// Logout
function logout() {
    showNotification('Logged out successfully!');
    closeModal();
    
    // Reset application state
    cart = [];
    selectedMovie = null;
    updateCartDisplay();
}

// Notification system
function createNotificationContainer() {
    if (!document.querySelector('.notification')) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
}

function showNotification(message) {
    const notification = document.querySelector('.notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Modal system
function createModal() {
    if (!document.querySelector('.modal')) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="modal-title"></h2>
                    <span class="close" onclick="closeModal()">&times;</span>
                </div>
                <div class="modal-body"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }
}

function showModal(title, content) {
    const modal = document.querySelector('.modal');
    const modalTitle = document.querySelector('.modal-title');
    const modalBody = document.querySelector('.modal-body');
    
    if (modal && modalTitle && modalBody) {
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        modal.classList.add('show');
    }
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Escape key to close modal
    if (event.key === 'Escape') {
        closeModal();
    }
    
    // Ctrl+F to focus search
    if (event.ctrlKey && event.key === 'f') {
        event.preventDefault();
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Add some dynamic effects
function addDynamicEffects() {
    // Parallax effect for featured movie
    const featuredMovie = document.querySelector('.featured-movie');
    if (featuredMovie) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            featuredMovie.style.transform = `translateY(${scrolled * 0.1}px)`;
        });
    }
    
    // Random movie highlights
    setInterval(() => {
        const movieCards = document.querySelectorAll('.movie-card:not(.selected)');
        const randomCard = movieCards[Math.floor(Math.random() * movieCards.length)];
        if (randomCard) {
            randomCard.style.boxShadow = '0 0 20px rgba(212, 175, 55, 0.5)';
            setTimeout(() => {
                randomCard.style.boxShadow = '';
            }, 2000);
        }
    }, 10000);
}

// Initialize dynamic effects after page load
window.addEventListener('load', addDynamicEffects);