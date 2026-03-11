// ==================== */
// DOM Elements */
// ==================== */

const ctaButton = document.getElementById('ctaButton');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const navLinks = document.querySelectorAll('.nav-link');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

// ==================== */
// Event Listeners */
// ==================== */

// CTA Button - Scroll to contact section
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Navigation links - Smooth scroll for internal links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Check if it's an internal link (starts with #)
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href;
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
        // For external links (HTML files), allow normal navigation
    });
});

// Contact form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleFormSubmit();
    });
}

// Login form submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLoginSubmit();
    });
}

// ==================== */
// Functions */
// ==================== */

/**
 * Handle form submission
 */
function handleFormSubmit() {
    const formData = new FormData(contactForm);
    const data = {
        name: contactForm.querySelector('input[type="text"]').value,
        email: contactForm.querySelector('input[type="email"]').value,
        message: contactForm.querySelector('textarea').value
    };

    // Validate form data
    if (!data.name || !data.email || !data.message) {
        showFormMessage('Please fill in all fields', 'error');
        return;
    }

    // Validate email format
    if (!isValidEmail(data.email)) {
        showFormMessage('Please enter a valid email address', 'error');
        return;
    }

    // Simulate successful submission
    // In a real application, you would send this data to a server
    console.log('Form submitted:', data);
    showFormMessage('Message sent successfully! We will get back to you soon.', 'success');
    contactForm.reset();

    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.classList.remove('success', 'error');
        formMessage.textContent = '';
    }, 5000);
}

/**
 * Show form message
 * @param {string} message - The message to display
 * @param {string} type - The message type ('success' or 'error')
 */
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('success', 'error');
    formMessage.classList.add(type);
}

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Utility function to add active class to navigation links based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.scrollY;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const sectionId = section.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);

/**
 * Handle login form submission
 */
function handleLoginSubmit() {
    const username = loginForm.querySelector('#username').value.trim();
    const password = loginForm.querySelector('#password').value;
    
    // Validate username
    const usernameError = validateUsername(username);
    if (usernameError) {
        showLoginMessage(usernameError, 'error');
        return;
    }
    
    // Validate password
    const passwordError = validatePassword(password);
    if (passwordError) {
        showLoginMessage(passwordError, 'error');
        return;
    }
    
    // If all validations pass
    showLoginMessage('Login successful! Welcome back.', 'success');
    loginForm.reset();
    
    // Clear message after 3 seconds
    setTimeout(() => {
        loginMessage.classList.remove('success', 'error');
        loginMessage.textContent = '';
    }, 3000);
}

/**
 * Validate username
 * @param {string} username - The username to validate
 * @returns {string|null} - Error message or null if valid
 */
function validateUsername(username) {
    if (username.length < 2) {
        return 'Username must be at least 2 characters long.';
    }
    
    if (username.length > 20) {
        return 'Username must be no more than 20 characters long.';
    }
    
    // Check if username contains numbers
    if (/\d/.test(username)) {
        return 'Username cannot contain numbers.';
    }
    
    return null;
}

/**
 * Validate password
 * @param {string} password - The password to validate
 * @returns {string|null} - Error message or null if valid
 */
function validatePassword(password) {
    if (password.length < 4) {
        return 'Password must be at least 4 characters long.';
    }
    
    return null;
}

/**
 * Show login message
 * @param {string} message - The message to display
 * @param {string} type - The message type ('success' or 'error')
 */
function showLoginMessage(message, type) {
    loginMessage.textContent = message;
    loginMessage.classList.remove('success', 'error');
    loginMessage.classList.add(type);
}

// ==================== */
// Initialization */
// ==================== */

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('Application initialized');
    updateActiveNavLink();
    // Add any other initialization code here
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
