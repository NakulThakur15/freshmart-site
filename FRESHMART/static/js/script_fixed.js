// FRESHMART - Fixed JavaScript for Error-Free Operation
// Simplified and robust version

document.addEventListener('DOMContentLoaded', function() {
    console.log('FRESHMART - Initializing...');
    
    // Initialize all features with error handling
    try {
        initializeMobileMenu();
        console.log('Mobile menu initialized');
    } catch (e) {
        console.error('Mobile menu error:', e);
    }
    
    try {
        initializeFlashMessages();
        console.log('Flash messages initialized');
    } catch (e) {
        console.error('Flash messages error:', e);
    }
    
    try {
        initializeCartCount();
        console.log('Cart count initialized');
    } catch (e) {
        console.error('Cart count error:', e);
    }
    
    try {
        initializeCartControls();
        console.log('Cart controls initialized');
    } catch (e) {
        console.error('Cart controls error:', e);
    }
});

// Mobile Menu
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

// Flash Messages
function initializeFlashMessages() {
    const closeButtons = document.querySelectorAll('.close-flash');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const flashMessage = this.closest('.flash-message');
            if (flashMessage) {
                flashMessage.style.display = 'none';
            }
        });
    });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        const messages = document.querySelectorAll('.flash-message');
        messages.forEach(msg => {
            msg.style.display = 'none';
        });
    }, 5000);
}

// Cart Count
function initializeCartCount() {
    fetch('/api/cart-count')
        .then(response => response.json())
        .then(data => {
            updateCartCountUI(data.count || 0);
        })
        .catch(error => {
            console.log('Using fallback cart count');
            updateCartCountUI(0);
        });
}

function updateCartCountUI(count) {
    const cartElements = document.querySelectorAll('.cart-count');
    cartElements.forEach(element => {
        element.textContent = count;
        element.style.display = count > 0 ? 'inline' : 'none';
    });
}

// Cart Controls
function initializeCartControls() {
    // Quantity buttons
    const quantityBtns = document.querySelectorAll('.quantity-btn');
    quantityBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.getAttribute('href');
            
            // Simple redirect fallback
            window.location.href = url;
        });
    });
    
    // Remove buttons
    const removeBtns = document.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.getAttribute('href');
            
            // Simple redirect fallback
            window.location.href = url;
        });
    });
}

// Utility function to show messages
function showMessage(message, type = 'info') {
    console.log(`${type.toUpperCase()}: ${message}`);
    
    // Create simple toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px;
        border-radius: 5px;
        z-index: 1000;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 3000);
}

console.log('FRESHMART - Script loaded successfully');
