// FRESHMART - Online Grocery Ordering System JavaScript
// Cart functionality and DOM manipulation

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const closeFlashButtons = document.querySelectorAll('.close-flash');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeFlashMessages();
    initializeSearch();
    initializeCategoryFilters();
    initializeFormValidation();
    initializeProductCards();
    initializeSmoothScroll();
    initializeLazyLoading();
    initializeCartFunctionality();
});

// Mobile Menu Toggle
function initializeMobileMenu() {
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Flash Messages
function initializeFlashMessages() {
    closeFlashButtons.forEach(button => {
        button.addEventListener('click', closeFlashMessage);
    });
    
    // Auto-hide flash messages after 5 seconds
    setTimeout(autoHideFlashMessages, 5000);
}

function closeFlashMessage(event) {
    const flashMessage = event.target.closest('.flash-message');
    if (flashMessage) {
        flashMessage.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            flashMessage.remove();
        }, 300);
    }
}

function autoHideFlashMessages() {
    const flashMessages = document.querySelectorAll('.flash-message');
    flashMessages.forEach(message => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            message.remove();
        }, 300);
    });
}

// Search Functionality
function initializeSearch() {
    const searchForm = document.querySelector('.search-bar form');
    const searchInput = document.querySelector('.search-bar input');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', handleSearchSubmit);
        searchInput.addEventListener('input', handleSearchInput);
    }
}

function handleSearchSubmit(event) {
    const query = searchInput.value.trim();
    if (!query) {
        event.preventDefault();
        searchInput.focus();
    }
}

function handleSearchInput(event) {
    const query = event.target.value.trim();
    console.log('Search query:', query);
}

// Category Filter Functions
function initializeCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', handleCategoryFilter);
    });
}

function handleCategoryFilter(event) {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Form Validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
}

function handleFormSubmit(event) {
    if (!validateForm(event.target)) {
        event.preventDefault();
    }
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            clearFieldError(field);
        }
    });
    
    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !isValidEmail(field.value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        }
    });
    
    // Phone validation
    const phoneFields = form.querySelectorAll('input[type="tel"]');
    phoneFields.forEach(field => {
        if (field.value && !isValidPhone(field.value)) {
            showFieldError(field, 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    field.style.borderColor = '#f44336';
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
    
    const newError = document.createElement('div');
    newError.className = 'field-error';
    newError.textContent = message;
    newError.style.color = '#f44336';
    newError.style.fontSize = '0.875rem';
    newError.style.marginTop = '0.25rem';
    field.parentNode.appendChild(newError);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
}

// Product Card Interactions
function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Smooth Scroll for anchor links
function initializeSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Image Lazy Loading
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Cart Functionality
function initializeCartFunctionality() {
    updateCartDisplay();
    initializeCartControls();
    initializeRemoveButtons();
}

// Update cart count in navigation
function updateCartDisplay() {
    // Get cart from session or local storage as fallback
    let cartCount = 0;
    
    // Try to get cart count from session first
    fetch('/api/cart-count', {
        method: 'GET',
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    })
    .then(response => response.json())
    .then(data => {
        cartCount = data.count || 0;
        updateCartCountUI(cartCount);
    })
    .catch(error => {
        console.error('Error getting cart count:', error);
        // Fallback to local storage
        const cart = JSON.parse(localStorage.getItem('freshmart_cart') || '{}');
        cartCount = Object.keys(cart).length;
        updateCartCountUI(cartCount);
    });
}

function updateCartCountUI(count) {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = count;
        element.style.display = count > 0 ? 'inline' : 'none';
    });
}

// Cart quantity controls
function initializeCartControls() {
    const quantityBtns = document.querySelectorAll('.quantity-btn');
    
    quantityBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.getAttribute('href');
            
            // Make AJAX call to update cart
            fetch(url, {
                method: 'GET',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Reload page to show updated cart
                    window.location.reload();
                }
            })
            .catch(error => {
                console.error('Error updating cart:', error);
                // Fallback: just redirect
                window.location.href = url;
            });
        });
    });
}

// Remove from cart functionality - Simple version
function initializeRemoveButtons() {
    const removeBtns = document.querySelectorAll('.remove-btn');
    console.log('Found remove buttons:', removeBtns.length);
    
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = this.getAttribute('href');
            console.log('Remove button clicked, URL:', url);
            
            console.log('Removing item immediately');
            // Make AJAX call to remove from cart
            fetch(url, {
                method: 'GET',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(response => {
                console.log('Response status:', response.status);
                return response.json();
            })
            .then(data => {
                console.log('Response data:', data);
                if (data.success) {
                    console.log('Remove successful, reloading page');
                    // Reload page to show updated cart
                    window.location.reload();
                }
            })
            .catch(error => {
                console.error('Error removing from cart:', error);
                console.log('Falling back to direct redirect');
                // Fallback: just redirect
                window.location.href = url;
            });
        });
    });
}

// Simple direct link fallback (no JavaScript required)
function setupDirectRemoveLinks() {
    const removeBtns = document.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
        // Add a simple onclick that works even if JavaScript fails
        btn.onclick = function(e) {
            if (e.shiftKey) { // Allow shift+click for direct link
                return true; // Let the link work normally
            }
            return false; // Prevent default for AJAX
        };
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add CSS animation for slideOut
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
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
