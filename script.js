// Electronics products data with enhanced details
const products = [
    {
        id: 1,
        title: "Sony WH-1000XM5 Wireless Headphones",
        description: "Industry-leading noise canceling headphones with premium sound quality and 30-hour battery life",
        price: 24999,
        originalPrice: 29999,
        discount: 17,
        category: "audio",
        rating: 4.8,
        reviews: 2156,
        badge: "Bestseller",
        image: "sony-headphones.jpg",
        icon: "fas fa-headphones"
    },
    {
        id: 2,
        title: "Apple Watch Series 9",
        description: "Advanced health monitoring with ECG, blood oxygen, and fitness tracking capabilities",
        price: 41999,
        originalPrice: 45999,
        discount: 9,
        category: "mobile",
        rating: 4.9,
        reviews: 1834,
        badge: "New",
        image: "apple-watch.jpg",
        icon: "fas fa-watch"
    },
    {
        id: 3,
        title: "JBL Charge 5 Bluetooth Speaker",
        description: "Powerful portable speaker with deep bass, waterproof design and 20-hour playtime",
        price: 12999,
        originalPrice: 15999,
        discount: 19,
        category: "audio",
        rating: 4.6,
        reviews: 892,
        badge: "Popular",
        image: "jbl-speaker.jpg",
        icon: "fas fa-volume-up"
    },
    {
        id: 4,
        title: "Razer BlackWidow V4 Gaming Keyboard",
        description: "Mechanical gaming keyboard with tactile switches, RGB lighting, and programmable keys",
        price: 18999,
        originalPrice: 22999,
        discount: 17,
        category: "gaming",
        rating: 4.7,
        reviews: 1245,
        badge: "Gaming",
        image: "razer-keyboard.jpg",
        icon: "fas fa-keyboard"
    },
    {
        id: 5,
        title: "GoPro HERO12 Black Action Camera",
        description: "Revolutionary 5.3K video recording with HyperSmooth stabilization and waterproof design",
        price: 43999,
        originalPrice: 47999,
        discount: 8,
        category: "mobile",
        rating: 4.8,
        reviews: 756,
        badge: "Pro",
        image: "gopro-camera.jpg",
        icon: "fas fa-camera"
    },
    {
        id: 6,
        title: "Anker PowerCore 26800 Wireless",
        description: "Ultra-high capacity wireless power bank with fast charging and multiple device support",
        price: 8999,
        originalPrice: 11999,
        discount: 25,
        category: "mobile",
        rating: 4.5,
        reviews: 2341,
        badge: "Deal",
        image: "anker-powerbank.jpg",
        icon: "fas fa-battery-three-quarters"
    },
    {
        id: 7,
        title: "Amazon Echo Studio Smart Speaker",
        description: "Premium smart speaker with immersive 3D audio, Alexa built-in, and smart home control",
        price: 22999,
        originalPrice: 24999,
        discount: 8,
        category: "audio",
        rating: 4.4,
        reviews: 1567,
        badge: "Smart",
        image: "echo-studio.jpg",
        icon: "fas fa-home"
    },
    {
        id: 8,
        title: "DJI Mini 4 Pro Drone",
        description: "Professional 4K HDR drone with 45-minute flight time, obstacle avoidance, and cinematic modes",
        price: 89999,
        originalPrice: 94999,
        discount: 5,
        category: "mobile",
        rating: 4.9,
        reviews: 423,
        badge: "Premium",
        image: "dji-drone.jpg",
        icon: "fas fa-helicopter"
    },
    {
        id: 9,
        title: "Logitech G Pro X Gaming Mouse",
        description: "Ultra-lightweight wireless gaming mouse with HERO sensor and 70-hour battery life",
        price: 13999,
        originalPrice: 16999,
        discount: 18,
        category: "gaming",
        rating: 4.7,
        reviews: 987,
        badge: "Esports",
        image: "logitec-mouse.jpg",
        icon: "fas fa-mouse"
    },
    {
        id: 10,
        title: "iPad Air 10.9-inch with M2 Chip",
        description: "Powerful tablet with M2 chip, 10.9-inch Liquid Retina display, and Apple Pencil support",
        price: 59999,
        originalPrice: 64999,
        discount: 8,
        category: "mobile",
        rating: 4.8,
        reviews: 1678,
        badge: "Featured",
        image: "ipad-air.jpg",
        icon: "fas fa-tablet-alt"
    }
];

// Shopping cart array (using localStorage for persistence)
let cart = JSON.parse(localStorage.getItem('zimindia_cart')) || [];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    setupHeaderScroll();
    setupFilterTabs();
    
    // Load products on home page
    if (document.getElementById('product-grid')) {
        loadProducts();
        setupProductAnimations();
    }
    
    // Load cart items on cart page
    if (document.getElementById('cart-items')) {
        loadCartItems();
    }
    
    // Load order summary on order page
    if (document.getElementById('order-items')) {
        loadOrderSummary();
        setupOrderForm();
    }
    
    // Setup smooth scrolling
    setupSmoothScrolling();
    
    // Load favorites
    loadFavorites();
});

// Header scroll effect
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Setup filter tabs
function setupFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            filterProducts(filter);
        });
    });
}

// Filter products by category
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// Setup product animations
function setupProductAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        observer.observe(card);
    });
}

// Setup smooth scrolling
function setupSmoothScrolling() {
    document.addEventListener('click', function(e) {
        if (e.target.matches('.hero-btn.primary-btn')) {
            e.preventDefault();
            const productsSection = document.querySelector('.products');
            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
}

// Load favorites
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('zimindia_favorites')) || [];
    
    favorites.forEach(productId => {
        const favoriteBtn = document.querySelector(`[onclick="toggleFavorite(${productId})"]`);
        if (favoriteBtn) {
            const icon = favoriteBtn.querySelector('i');
            icon.className = 'fas fa-heart';
        }
    });
}

// Display products (main function used by filtering)
function displayProducts(productsToShow = products) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
    
    // Update wishlist buttons after products are loaded
    setTimeout(() => {
        wishlistItems.forEach(productId => {
            updateWishlistButton(productId, true);
        });
    }, 100);
}

// Load products into the grid (legacy function)
function loadProducts() {
    displayProducts(products);
}

// Create product card element with enhanced design
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;
    
    const discountBadge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        ${discountBadge}
        <button class="product-favorite" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
            <i class="far fa-heart"></i>
        </button>
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="fallback-icon" style="display:none; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666;">
                <i class="${product.icon}" style="font-size: 3rem; margin-bottom: 0.5rem;"></i>
                <span style="font-size: 0.9rem;">Image: ${product.image}</span>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                <div class="rating-stars">${stars}</div>
                <span class="rating-text">${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-price-container">
                <span class="product-price">₹${product.price.toLocaleString()}</span>
                <span class="product-original-price">₹${product.originalPrice.toLocaleString()}</span>
                <span class="product-discount">${product.discount}% OFF</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-secondary" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Add to Cart
                </button>
                <button class="btn btn-primary" onclick="buyNow(${product.id})">
                    <i class="fas fa-bolt"></i>
                    Buy Now
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Toggle favorite functionality
function toggleFavorite(productId) {
    const favorites = JSON.parse(localStorage.getItem('zimindia_favorites')) || [];
    const favoriteBtn = event.target.closest('.product-favorite');
    const icon = favoriteBtn.querySelector('i');
    
    if (favorites.includes(productId)) {
        // Remove from favorites
        const index = favorites.indexOf(productId);
        favorites.splice(index, 1);
        icon.className = 'far fa-heart';
        showNotification('Removed from favorites', 'info');
    } else {
        // Add to favorites
        favorites.push(productId);
        icon.className = 'fas fa-heart';
        showNotification('Added to favorites', 'success');
    }
    
    localStorage.setItem('zimindia_favorites', JSON.stringify(favorites));
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${product.title} added to cart!`, 'success');
}

// Buy now functionality
function buyNow(productId) {
    addToCart(productId);
    window.location.href = 'order.html';
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('zimindia_cart', JSON.stringify(cart));
}

// Load cart items on cart page
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItemsContainer.appendChild(cartItem);
    });
    
    updateCartSummary();
}

// Create cart item element
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="fallback-text" style="display:none;">Product<br>Image</div>
        </div>
        <div class="cart-item-details">
            <h4 class="cart-item-title">${item.title}</h4>
            <p class="cart-item-price">₹${item.price.toLocaleString()}</p>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    
    return cartItem;
}

// Update item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    loadCartItems();
    updateCartCount();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    loadCartItems();
    updateCartCount();
    
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.title} removed from cart!`, 'info');
    }
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18); // 18% tax
    const shipping = 99;
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('tax').textContent = `₹${tax.toLocaleString()}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString()}`;
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    window.location.href = 'order.html';
}

// Load order summary
function loadOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    orderItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        
        orderItem.innerHTML = `
            <div class="order-item-info">
                <div class="order-item-title">${item.title}</div>
                <div class="order-item-quantity">Qty: ${item.quantity}</div>
            </div>
            <div class="order-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
        `;
        
        orderItemsContainer.appendChild(orderItem);
    });
    
    updateOrderSummary();
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18); // 18% tax
    const shipping = 99;
    const total = subtotal + tax + shipping;
    
    document.getElementById('order-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('order-tax').textContent = `₹${tax.toLocaleString()}`;
    document.getElementById('order-total').textContent = `₹${total.toLocaleString()}`;
}

// Setup order form
function setupOrderForm() {
    const checkoutForm = document.getElementById('checkout-form');
    
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(checkoutForm);
        const orderData = {};
        
        for (let [key, value] of formData.entries()) {
            orderData[key] = value;
        }
        
        // Validate required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode', 'country'];
        const missingFields = requiredFields.filter(field => !orderData[field]);
        
        if (missingFields.length > 0) {
            showNotification('Please fill in all required fields!', 'error');
            return;
        }
        
        // Process order
        processOrder(orderData);
    });
}

// Process order with loading state
function processOrder(orderData) {
    const submitBtn = document.querySelector('.place-order-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Show loading state
    submitBtn.disabled = true;
    btnText.style.opacity = '0';
    btnLoader.style.display = 'block';
    
    // Simulate order processing with delay
    setTimeout(() => {
        const orderId = 'ZIM' + Date.now().toString().slice(-6);
        
        // Store order in localStorage (in a real app, this would be sent to a server)
        const orderHistory = JSON.parse(localStorage.getItem('zimindia_orders')) || [];
        const newOrder = {
            id: orderId,
            items: [...cart],
            customerInfo: orderData,
            total: calculateOrderTotal(),
            date: new Date().toISOString(),
            status: 'Confirmed'
        };
        
        orderHistory.push(newOrder);
        localStorage.setItem('zimindia_orders', JSON.stringify(orderHistory));
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();
        
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.opacity = '1';
        btnLoader.style.display = 'none';
        
        // Show success modal
        showOrderSuccess(orderId);
        
        // Send confirmation
        showNotification('Order confirmation sent to your email!', 'success');
        
    }, 2000); // 2 second delay to simulate processing
}

// Calculate order total
function calculateOrderTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18);
    const shipping = 99;
    return subtotal + tax + shipping;
}

// Show order success modal with enhanced details
function showOrderSuccess(orderId) {
    const total = calculateOrderTotal();
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('final-total').textContent = `₹${total.toLocaleString()}`;
    document.getElementById('success-modal').style.display = 'block';
    
    // Add celebration effect
    setTimeout(() => {
        confettiEffect();
    }, 500);
}

// Confetti effect for success
function confettiEffect() {
    // Create floating elements
    for (let i = 0; i < 15; i++) {
        createConfettiPiece();
    }
}

function createConfettiPiece() {
    const confetti = document.createElement('div');
    confetti.innerHTML = ['🎉', '✨', '🎊', '⭐'][Math.floor(Math.random() * 4)];
    confetti.style.position = 'fixed';
    confetti.style.fontSize = '20px';
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-50px';
    confetti.style.zIndex = '10000';
    confetti.style.pointerEvents = 'none';
    
    document.body.appendChild(confetti);
    
    const animation = confetti.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
    ], {
        duration: 3000 + Math.random() * 2000,
        easing: 'linear'
    });
    
    animation.onfinish = () => {
        confetti.remove();
    };
}

// Track order functionality
function trackOrder() {
    showNotification('Order tracking feature coming soon!', 'info');
}

// Go to home page
function goHome() {
    window.location.href = 'index.html';
}

// Back to cart functionality
document.addEventListener('DOMContentLoaded', function() {
    // Existing code...
    
    // Add back to cart button functionality
    const backToCartBtn = document.querySelector('.back-to-cart-btn');
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
    }
    
    // Enhanced form validation
    setupFormValidation();
    
    // PIN code validation
    setupPincodeValidation();
    
    // Phone number formatting
    setupPhoneFormatting();
});

// Form validation enhancements
function setupFormValidation() {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    
    // Real-time validation
    const inputs = form.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    removeFieldError(field);
    
    if (!value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Specific validation rules
    switch (field.type) {
        case 'email':
            if (!isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'tel':
            if (!isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
    }
    
    // PIN code validation
    if (field.name === 'pincode' && !isValidPincode(value)) {
        showFieldError(field, 'Please enter a valid 6-digit PIN code');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.style.borderColor = '#dc3545';
    
    let errorDiv = field.parentNode.querySelector('.field-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.3rem';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function removeFieldError(field) {
    field.style.borderColor = '';
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function clearFieldError(event) {
    removeFieldError(event.target);
}

// Validation helper functions
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\+]?[\d\s\-\(\)]{10,}$/.test(phone.replace(/\s/g, ''));
}

function isValidPincode(pincode) {
    return /^\d{6}$/.test(pincode);
}

// PIN code validation setup
function setupPincodeValidation() {
    const pincodeInput = document.getElementById('pincode');
    if (pincodeInput) {
        pincodeInput.addEventListener('input', function(e) {
            // Only allow numbers
            this.value = this.value.replace(/\D/g, '');
            // Limit to 6 digits
            if (this.value.length > 6) {
                this.value = this.value.slice(0, 6);
            }
        });
    }
}

// Phone number formatting
function setupPhoneFormatting() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            this.value = value;
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        backgroundColor: getNotificationColor(type),
        color: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        zIndex: '1000',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        animation: 'slideInRight 0.3s ease',
        minWidth: '300px'
    });
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    return colors[type] || colors.info;
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('success-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
        goHome();
    }
});

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                // Simulate subscription
                showNotification('Thank you for subscribing! You will receive updates soon.', 'success');
                this.querySelector('input[type="email"]').value = '';
            }
        });
    }
});

// Smooth scrolling for internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('.hero-btn.primary-btn')) {
        e.preventDefault();
        const productsSection = document.querySelector('.products');
        if (productsSection) {
            productsSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
    
    // Footer link animations
    if (e.target.matches('.footer-links a')) {
        e.preventDefault();
        showNotification('Feature coming soon!', 'info');
    }
    
    // Social link animations
    if (e.target.matches('.social-link') || e.target.closest('.social-link')) {
        e.preventDefault();
        showNotification('Follow us on social media!', 'info');
    }
});

// Advanced Search and Filtering
let filteredProducts = [...products];

function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (searchInput && searchSuggestions) {
        searchInput.addEventListener('input', handleSearchInput);
        searchInput.addEventListener('focus', showSearchSuggestions);
        document.addEventListener('click', hideSearchSuggestions);
    }
    
    initializeFilters();
    initializePriceRange();
}

function handleSearchInput(event) {
    const query = event.target.value.trim().toLowerCase();
    const suggestions = document.getElementById('searchSuggestions');
    
    if (query.length > 0) {
        const matchingProducts = products.filter(product => 
            product.title.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        
        displaySearchSuggestions(matchingProducts.slice(0, 5));
        performSearch(query);
    } else {
        suggestions.innerHTML = '';
        filteredProducts = [...products];
        displayProducts(filteredProducts);
    }
}

function displaySearchSuggestions(suggestions) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (suggestions.length > 0) {
        suggestionsContainer.innerHTML = suggestions.map(product => `
            <div class="search-suggestion" onclick="selectSuggestion('${product.title}')">
                <img src="${product.image}" alt="${product.title}" class="suggestion-image" onerror="this.src='https://via.placeholder.com/50x50'">
                <div class="suggestion-details">
                    <div class="suggestion-name">${product.title}</div>
                    <div class="suggestion-price">₹${product.price.toLocaleString()}</div>
                </div>
            </div>
        `).join('');
        suggestionsContainer.style.display = 'block';
    } else {
        suggestionsContainer.innerHTML = '<div class="no-suggestions">No products found</div>';
        suggestionsContainer.style.display = 'block';
    }
}

function selectSuggestion(productTitle) {
    document.getElementById('searchInput').value = productTitle;
    performSearch(productTitle.toLowerCase());
    document.getElementById('searchSuggestions').style.display = 'none';
}

function showSearchSuggestions() {
    const suggestions = document.getElementById('searchSuggestions');
    if (suggestions.innerHTML.trim() !== '') {
        suggestions.style.display = 'block';
    }
}

function hideSearchSuggestions(event) {
    const searchContainer = document.querySelector('.search-container');
    if (searchContainer && !searchContainer.contains(event.target)) {
        document.getElementById('searchSuggestions').style.display = 'none';
    }
}

function performSearch(query) {
    filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    
    displayProducts(filteredProducts);
    updateResultsInfo();
}

// Filter Functions
function initializeFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterByCategory(tab.dataset.category);
        });
    });
    
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }
    
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }
}

function initializePriceRange() {
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    
    if (priceMin && priceMax) {
        priceMin.addEventListener('input', updatePriceFilter);
        priceMax.addEventListener('input', updatePriceFilter);
        
        const prices = products.map(p => p.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        
        priceMin.min = minPrice;
        priceMin.max = maxPrice;
        priceMin.value = minPrice;
        
        priceMax.min = minPrice;
        priceMax.max = maxPrice;
        priceMax.value = maxPrice;
        
        updatePriceDisplay();
    }
}

function updatePriceFilter() {
    updatePriceDisplay();
    applyPriceFilter();
}

function updatePriceDisplay() {
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const priceMinValue = document.getElementById('priceMinValue');
    const priceMaxValue = document.getElementById('priceMaxValue');
    
    if (priceMinValue && priceMaxValue && priceMin && priceMax) {
        priceMinValue.textContent = `₹${parseInt(priceMin.value).toLocaleString()}`;
        priceMaxValue.textContent = `₹${parseInt(priceMax.value).toLocaleString()}`;
    }
}

function filterByCategory(category) {
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
    }
    
    displayProducts(filteredProducts);
    updateResultsInfo();
}

function applyPriceFilter() {
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    
    if (priceMin && priceMax) {
        const minPrice = parseInt(priceMin.value);
        const maxPrice = parseInt(priceMax.value);
        
        filteredProducts = products.filter(product => 
            product.price >= minPrice && product.price <= maxPrice
        );
        
        // Apply category filter if active
        const activeCategory = document.querySelector('.filter-tab.active');
        if (activeCategory && activeCategory.dataset.category !== 'all') {
            filteredProducts = filteredProducts.filter(product => 
                product.category.toLowerCase() === activeCategory.dataset.category.toLowerCase()
            );
        }
    }
    
    displayProducts(filteredProducts);
    updateResultsInfo();
}

function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    
    switch (sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    displayProducts(filteredProducts);
}

function clearAllFilters() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }
    
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.category === 'all') {
            tab.classList.add('active');
        }
    });
    
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    if (priceMin && priceMax) {
        const prices = products.map(p => p.price);
        priceMin.value = Math.min(...prices);
        priceMax.value = Math.max(...prices);
        updatePriceDisplay();
    }
    
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.value = 'default';
    }
    
    filteredProducts = [...products];
    displayProducts(filteredProducts);
    updateResultsInfo();
}

function updateResultsInfo() {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredProducts.length} of ${products.length} products`;
    }
}

// Wishlist Management
let wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];

function addToWishlist(productId) {
    console.log('=== ADD TO WISHLIST DEBUG ===');
    console.log('Product ID:', productId);
    console.log('Current wishlist before:', wishlistItems);
    
    if (!wishlistItems.includes(productId)) {
        wishlistItems.push(productId);
        localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
        console.log('Added to wishlist. New wishlist:', wishlistItems);
        console.log('Stored in localStorage:', localStorage.getItem('wishlistItems'));
        
        updateWishlistCount();
        showNotification('Added to wishlist!', 'success');
        updateWishlistButton(productId, true);
        
        // If we're on the wishlist page, refresh the display
        if (document.getElementById('wishlist-items') || document.getElementById('wishlistGrid')) {
            console.log('On wishlist page - refreshing display');
            displayWishlistItems();
        }
    } else {
        console.log('Product already in wishlist - removing instead');
        removeFromWishlist(productId);
    }
}

function removeFromWishlist(productId) {
    wishlistItems = wishlistItems.filter(id => id !== productId);
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    updateWishlistCount();
    showNotification('Removed from wishlist', 'success');
    updateWishlistButton(productId, false);
    
    // Refresh wishlist page if currently viewing
    if (document.getElementById('wishlistGrid')) {
        displayWishlistItems();
    }
}

function updateWishlistButton(productId, inWishlist) {
    const wishlistBtn = document.querySelector(`[onclick="addToWishlist(${productId})"]`);
    if (wishlistBtn) {
        const icon = wishlistBtn.querySelector('i');
        if (inWishlist) {
            icon.className = 'fas fa-heart';
            wishlistBtn.style.color = '#e74c3c';
            wishlistBtn.classList.add('favorited');
        } else {
            icon.className = 'far fa-heart';
            wishlistBtn.style.color = '#666';
            wishlistBtn.classList.remove('favorited');
        }
    }
}

function updateWishlistCount() {
    // Update the main wishlist counter in navigation
    const wishlistCountElement = document.getElementById('wishlist-count');
    if (wishlistCountElement) {
        wishlistCountElement.textContent = wishlistItems.length;
    }
    
    // Update any other wishlist counters on different pages
    const allWishlistCounters = document.querySelectorAll('.wishlist-count');
    allWishlistCounters.forEach(counter => {
        counter.textContent = wishlistItems.length;
        counter.style.display = wishlistItems.length > 0 ? 'inline' : 'none';
    });
}

function displayWishlistItems() {
    console.log('=== WISHLIST DEBUG START ===');
    console.log('Current wishlistItems array:', wishlistItems);
    console.log('Wishlist length:', wishlistItems.length);
    console.log('Current page URL:', window.location.href);
    console.log('Products array available:', !!products);
    console.log('Products array length:', products ? products.length : 'undefined');
    
    // Try both possible container IDs
    let wishlistContainer = document.getElementById('wishlist-items');
    if (!wishlistContainer) {
        wishlistContainer = document.getElementById('wishlistGrid');
    }
    
    const emptyState = document.getElementById('empty-wishlist');
    
    console.log('Wishlist container found:', !!wishlistContainer);
    console.log('Empty state element found:', !!emptyState);
    
    if (!wishlistContainer) {
        console.log('ERROR: No wishlist container found!');
        return;
    }
    
    console.log('Filtering products...');
    console.log('Wishlist IDs to match:', wishlistItems);
    console.log('Available product IDs:', products.map(p => p.id));
    
    const wishlistProducts = products.filter(product => {
        const isIncluded = wishlistItems.includes(product.id);
        console.log(`Product ${product.id} (${product.title}) - In wishlist: ${isIncluded}`);
        return isIncluded;
    });
    
    console.log('Wishlist products found:', wishlistProducts.length);
    console.log('Wishlist products:', wishlistProducts.map(p => ({id: p.id, title: p.title})));
    
    if (wishlistProducts.length === 0) {
        console.log('No wishlist products - showing empty state');
        wishlistContainer.style.display = 'none';
        if (emptyState) {
            emptyState.style.display = 'block';
        }
        return;
    }
    
    console.log('Showing wishlist products');
    if (emptyState) emptyState.style.display = 'none';
    wishlistContainer.style.display = 'grid';
    
    console.log('About to set innerHTML for wishlist container');
    console.log('Container element:', wishlistContainer);
    
    const htmlContent = wishlistProducts.map(product => {
        console.log('Processing product:', product.title);
        return `
        <div class="wishlist-item" data-aos="fade-up">
            <div class="wishlist-item-image">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
                <div class="wishlist-item-badge">${product.badge || ''}</div>
            </div>
            <div class="wishlist-item-details">
                <div class="wishlist-item-category">${product.category}</div>
                <h3 class="wishlist-item-title">${product.title}</h3>
                <p class="wishlist-item-description">${product.description}</p>
                <div class="wishlist-item-rating">
                    ${generateStarRating(product.rating)}
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="wishlist-item-price">
                    <span class="current-price">₹${product.price.toLocaleString()}</span>
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                    <span class="discount">${product.discount}% OFF</span>
                </div>
            </div>
            <div class="wishlist-item-actions">
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
                <button class="remove-from-wishlist-btn" onclick="removeFromWishlist(${product.id})">
                    <i class="fas fa-heart-broken"></i>
                    Remove
                </button>
                <button class="buy-now-btn" onclick="buyNow(${product.id})">
                    <i class="fas fa-bolt"></i>
                    Buy Now
                </button>
            </div>
        </div>
        `;
    }).join('');
    
    console.log('Generated HTML content length:', htmlContent.length);
    wishlistContainer.innerHTML = htmlContent;
    console.log('Wishlist items displayed successfully!');
    console.log('=== WISHLIST DEBUG END ===');
    
    // Load recommended products
    loadRecommendations();
}

// Dashboard Functions
function initializeDashboard() {
    displayUserStats();
    displayOrderHistory();
    displayRecentActivity();
}

function displayUserStats() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const totalCartValue = cartItems.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    
    const stats = {
        totalOrders: Math.floor(Math.random() * 50) + 10,
        totalSpent: (Math.random() * 50000 + totalCartValue).toFixed(2),
        wishlistItems: wishlistItems.length,
        reviewsWritten: Math.floor(Math.random() * 20) + 5
    };

    const elements = {
        totalOrders: document.getElementById('totalOrders'),
        totalSpent: document.getElementById('totalSpent'),
        wishlistCount: document.getElementById('wishlistCount'),
        reviewsCount: document.getElementById('reviewsCount')
    };

    if (elements.totalOrders) elements.totalOrders.textContent = stats.totalOrders;
    if (elements.totalSpent) elements.totalSpent.textContent = `₹${stats.totalSpent}`;
    if (elements.wishlistCount) elements.wishlistCount.textContent = stats.wishlistItems;
    if (elements.reviewsCount) elements.reviewsCount.textContent = stats.reviewsWritten;
}

function displayOrderHistory() {
    const orderHistory = document.getElementById('orderHistory');
    if (!orderHistory) return;

    const orders = [
        { id: '#ORD001', date: '2024-01-15', status: 'Delivered', amount: '₹24,999', product: 'Sony WH-1000XM5' },
        { id: '#ORD002', date: '2024-01-10', status: 'Shipped', amount: '₹41,999', product: 'Apple Watch Series 9' },
        { id: '#ORD003', date: '2024-01-05', status: 'Processing', amount: '₹12,999', product: 'JBL Charge 5 Speaker' }
    ];

    orderHistory.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-details">
                <div class="order-header">
                    <span class="order-id">${order.id}</span>
                    <span class="order-date">${order.date}</span>
                </div>
                <div class="order-product">${order.product}</div>
            </div>
            <div class="order-status ${order.status.toLowerCase()}">${order.status}</div>
            <div class="order-amount">${order.amount}</div>
        </div>
    `).join('');
}

function displayRecentActivity() {
    const activities = [
        'Added Sony WH-1000XM5 to wishlist',
        'Reviewed Apple Watch Series 9',
        'Ordered JBL Charge 5 Speaker',
        'Updated profile information'
    ];

    const activityList = document.getElementById('recentActivity');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <i class="fas fa-circle"></i>
                <span>${activity}</span>
            </div>
        `).join('');
    }
}

// Filter Toggle
function toggleFilters() {
    const filtersContainer = document.getElementById('advancedFilters');
    const toggleBtn = document.querySelector('.filter-toggle-btn');
    const toggleIcon = document.querySelector('.toggle-icon');
    
    if (filtersContainer.style.display === 'none' || filtersContainer.style.display === '') {
        filtersContainer.style.display = 'block';
        toggleBtn.classList.add('active');
        toggleIcon.style.transform = 'rotate(180deg)';
    } else {
        filtersContainer.style.display = 'none';
        toggleBtn.classList.remove('active');
        toggleIcon.style.transform = 'rotate(0deg)';
    }
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    const darkModeIcon = document.querySelector('#theme-toggle i');
    if (darkModeIcon) {
        darkModeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Show visual feedback
    showNotification(
        isDark ? 'Dark mode enabled! 🌙' : 'Light mode enabled! ☀️', 
        'success'
    );
}

function initializeDarkMode() {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        const darkModeIcon = document.querySelector('#theme-toggle i');
        if (darkModeIcon) {
            darkModeIcon.className = 'fas fa-sun';
        }
    }
}

// Enhanced initialization
document.addEventListener('DOMContentLoaded', function() {
    // Load wishlist from localStorage first
    const storedWishlist = localStorage.getItem('wishlistItems');
    if (storedWishlist) {
        wishlistItems = JSON.parse(storedWishlist);
        console.log('Loaded wishlist from localStorage:', wishlistItems);
    }
    
    // Core initialization
    displayProducts();
    // Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }
    updateCartCount();
    updateWishlistCount();
    initializeDarkMode();
    
    // Page-specific initialization
    if (document.getElementById('searchInput')) {
        initializeSearch();
    }
    
    // Check for wishlist page and display items
    const wishlistContainer = document.getElementById('wishlist-items') || document.getElementById('wishlistGrid');
    if (wishlistContainer) {
        console.log('Wishlist page detected - calling displayWishlistItems');
        displayWishlistItems();
        // Load recommendations after a short delay
        setTimeout(() => {
            loadRecommendations();
        }, 500);
        // Force another display attempt after page is fully loaded
        setTimeout(() => {
            console.log('Force displaying wishlist items again...');
            displayWishlistItems();
        }, 1000);
    }
    
    if (document.getElementById('totalOrders')) {
        initializeDashboard();
    }
    
    // Update wishlist buttons on product display
    setTimeout(() => {
        wishlistItems.forEach(productId => {
            updateWishlistButton(productId, true);
        });
    }, 100);
    
    // Initialize mobile enhancements
    initializeMobileEnhancements();
});

// Additional Wishlist Functions
function loadRecommendations() {
    const recommendationsGrid = document.getElementById('recommendations-grid');
    if (!recommendationsGrid) return;
    
    // Get products not in wishlist
    const availableProducts = products.filter(product => !wishlistItems.includes(product.id));
    const randomProducts = availableProducts.sort(() => 0.5 - Math.random()).slice(0, 4);
    
    recommendationsGrid.innerHTML = randomProducts.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
                <button class="product-favorite" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <button class="btn primary-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Clear entire wishlist
function clearWishlist() {
    if (wishlistItems.length === 0) {
        showNotification('Wishlist is already empty!', 'info');
        return;
    }
    
    if (confirm('Are you sure you want to clear your entire wishlist?')) {
        wishlistItems = [];
        localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
        updateWishlistCount();
        displayWishlistItems();
        showNotification('Wishlist cleared successfully!', 'success');
    }
}

// Debug function for wishlist testing
function debugWishlist() {
    console.log('=== WISHLIST STATUS ===');
    console.log('Current wishlistItems array:', wishlistItems);
    console.log('LocalStorage wishlistItems:', localStorage.getItem('wishlistItems'));
    console.log('Products array length:', products.length);
    
    // Check if wishlist page elements exist
    const wishlistContainer = document.getElementById('wishlist-items');
    const wishlistGrid = document.getElementById('wishlistGrid');
    const emptyState = document.getElementById('empty-wishlist');
    
    console.log('wishlist-items element:', !!wishlistContainer);
    console.log('wishlistGrid element:', !!wishlistGrid);
    console.log('empty-wishlist element:', !!emptyState);
    
    // Try to display wishlist items
    if (wishlistContainer || wishlistGrid) {
        console.log('Calling displayWishlistItems...');
        displayWishlistItems();
    }
}

// Make debug function available globally
window.debugWishlist = debugWishlist;

// Force display function for testing
function forceDisplayWishlist() {
    console.log('=== FORCE DISPLAY WISHLIST ===');
    const container = document.getElementById('wishlist-items');
    const emptyState = document.getElementById('empty-wishlist');
    
    if (!container) {
        console.log('ERROR: wishlist-items container not found!');
        return;
    }
    
    console.log('Container found:', container);
    console.log('Current wishlistItems:', wishlistItems);
    
    if (wishlistItems.length === 0) {
        console.log('No items in wishlist - showing empty state');
        container.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    // Hide empty state and show container
    if (emptyState) emptyState.style.display = 'none';
    container.style.display = 'grid';
    
    // Force display with simple HTML first
    container.innerHTML = '<div style="padding: 20px; background: #f0f0f0; margin: 10px; border-radius: 8px;">Testing: ' + wishlistItems.length + ' items in wishlist</div>';
    
    console.log('Container innerHTML set to:', container.innerHTML);
}

window.forceDisplayWishlist = forceDisplayWishlist;

// Simple diagnostic function
function diagnoseProblem() {
    console.log('=== DIAGNOSTIC CHECK ===');
    const stored = localStorage.getItem('wishlistItems');
    console.log('Raw localStorage data:', stored);
    
    const parsed = JSON.parse(stored || '[]');
    console.log('Parsed localStorage data:', parsed);
    
    console.log('Current wishlistItems variable:', wishlistItems);
    console.log('Are they the same?', JSON.stringify(parsed) === JSON.stringify(wishlistItems));
    
    console.log('Products available:', products.length);
    console.log('Sample product IDs:', products.slice(0, 5).map(p => p.id));
    
    const container = document.getElementById('wishlist-items');
    console.log('Container exists:', !!container);
    console.log('Container display style:', container ? container.style.display : 'N/A');
    
    // Try to force a simple display
    if (container && parsed.length > 0) {
        container.innerHTML = `<div style="padding: 20px; background: red; color: white; margin: 10px;">
            TEST: Found ${parsed.length} items in localStorage<br>
            IDs: ${parsed.join(', ')}<br>
            Container is working!
        </div>`;
    }
}

window.diagnoseProblem = diagnoseProblem;

// Utility function to generate star ratings
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // Add half star if needed
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Buy now function
function buyNow(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Add to cart first
        addToCart(productId);
        // Redirect to checkout/order page
        window.location.href = 'order.html';
        showNotification(`Proceeding to checkout with ${product.title}!`, 'success');
    }
}

// Mobile-specific enhancements
function initializeMobileEnhancements() {
    // Detect if user is on mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        document.body.classList.add('mobile-device');
        
        // Add mobile-specific event listeners
        addMobileTouchHandlers();
        optimizeMobilePerformance();
    }
}

function addMobileTouchHandlers() {
    // Improve button responsiveness on mobile
    document.addEventListener('touchstart', function(e) {
        if (e.target.closest('.btn, button, .product-card, .nav a')) {
            e.target.style.transform = 'scale(0.98)';
        }
    });
    
    document.addEventListener('touchend', function(e) {
        if (e.target.closest('.btn, button, .product-card, .nav a')) {
            setTimeout(() => {
                e.target.style.transform = '';
            }, 150);
        }
    });
    
    // Prevent double-tap zoom on buttons
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

function optimizeMobilePerformance() {
    // Lazy load images on mobile
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Optimize scroll performance
    let ticking = false;
    function updateScrollPosition() {
        // Update header transparency based on scroll
        const header = document.querySelector('.header');
        if (header) {
            const scrolled = window.pageYOffset > 50;
            header.classList.toggle('scrolled', scrolled);
        }
        ticking = false;
    }
    
    document.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollPosition);
            ticking = true;
        }
    });
}