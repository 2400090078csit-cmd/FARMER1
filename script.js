// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and sections
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Smooth scroll to top of section
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Form handling
    const loginForm = document.querySelector('#login .auth-form');
    const signupForm = document.querySelector('#signup .auth-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }

    // Button click handlers
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Skip if it's a form submit button
            if (this.type === 'submit') return;
            
            // Add ripple effect
            createRipple(e, this);
            
            // Handle specific button actions
            handleButtonClick(this);
        });
    });

    // Add scroll animations
    window.addEventListener('scroll', handleScroll);
    
    // Initialize animations on load
    initializeAnimations();
});

// Login handler
function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate login (in real app, this would be an API call)
    console.log('Login attempt:', { username, password });
    
    // Show success message
    showNotification('Login successful! Redirecting...', 'success');
    
    // Simulate redirect after 2 seconds
    setTimeout(() => {
        // Redirect to appropriate page based on user type
        showSection('home');
    }, 2000);
}

// Signup handler
function handleSignup() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const username = document.getElementById('new-username').value;
    const password = document.getElementById('new-password').value;
    
    if (!fullname || !email || !username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate signup (in real app, this would be an API call)
    console.log('Signup attempt:', { fullname, email, username, password });
    
    // Show success message
    showNotification('Account created successfully! Please login.', 'success');
    
    // Clear form
    document.querySelector('#signup .auth-form').reset();
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
        showSection('login');
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    const targetLink = document.querySelector(`[href="#${sectionId}"]`);
    
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Handle button clicks
function handleButtonClick(button) {
    const buttonText = button.textContent.toLowerCase();
    
    // Handle different button actions
    if (buttonText.includes('explore') || buttonText.includes('view') || buttonText.includes('visit') || buttonText.includes('read') || buttonText.includes('browse') || buttonText.includes('join') || buttonText.includes('get involved')) {
        showNotification('This feature is coming soon!', 'info');
    } else if (buttonText.includes('create') || buttonText.includes('schedule') || buttonText.includes('share') || buttonText.includes('become') || buttonText.includes('manage') || buttonText.includes('review')) {
        showNotification('Please login to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('for farmers')) {
        showSection('farmer');
    } else if (buttonText.includes('for public')) {
        showSection('public');
    }
}

// Create ripple effect
function createRipple(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Add ripple styles if not already present
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            .btn {
                position: relative;
                overflow: hidden;
            }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
                max-width: 300px;
            }
            .notification.success {
                background: #27ae60;
            }
            .notification.error {
                background: #e74c3c;
            }
            .notification.info {
                background: #3498db;
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Handle scroll animations
function handleScroll() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Add fade-in animation to elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and feature elements
    document.querySelectorAll('.resource-card, .expert-card, .public-card, .admin-card, .feature-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialize animations
function initializeAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.resource-card, .expert-card, .public-card, .admin-card, .feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
}

// Add smooth page transitions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        e.preventDefault();
        
        // Add fade out effect
        document.body.style.opacity = '0.8';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            // Navigation is handled by the main event listener
            document.body.style.opacity = '1';
        }, 300);
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'Escape' to go to home
    if (e.key === 'Escape') {
        showSection('home');
    }
    
    // Press '1-6' to navigate to sections
    if (e.key >= '1' && e.key <= '6') {
        const sections = ['home', 'farmer', 'expert', 'public', 'admin', 'login'];
        const index = parseInt(e.key) - 1;
        if (sections[index]) {
            showSection(sections[index]);
        }
    }
});

// Add search functionality (placeholder)
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search resources...';
    searchInput.className = 'search-input';
    
    // Add search styles
    const searchStyles = document.createElement('style');
    searchStyles.textContent = `
        .search-input {
            padding: 0.5rem 1rem;
            border: 2px solid var(--primary-color);
            border-radius: 25px;
            margin-left: auto;
            margin-right: 1rem;
            width: 200px;
            transition: var(--transition);
        }
        .search-input:focus {
            outline: none;
            width: 250px;
            box-shadow: 0 0 10px rgba(46, 204, 113, 0.3);
        }
        @media (max-width: 768px) {
            .search-input {
                display: none;
            }
        }
    `;
    document.head.appendChild(searchStyles);
    
    // Add to navigation
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        navContainer.insertBefore(searchInput, navContainer.lastElementChild);
    }
}

// Initialize search
addSearchFunctionality();
