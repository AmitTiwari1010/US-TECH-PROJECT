// Hero Carousel Variables
let currentSlideIndex = 0;
let slideInterval;

// Navigation Variables
let hamburger, navMenu, navLinks;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - Starting carousel initialization');
    
    // Initialize navigation variables
    hamburger = document.getElementById('hamburger');
    navMenu = document.getElementById('nav-menu');
    navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Navigation elements found:', {
        hamburger: !!hamburger,
        navMenu: !!navMenu,
        navLinks: navLinks.length
    });
    
    // Initialize other components
    initializeScrollAnimations();
    initializeNavbar();
    initializeMobileMenu();
    initializeContactForm();
    initializeSmoothScrolling();
    
    // Initialize carousel after everything else
    initializeCarousel();
});

// Hero Carousel Functionality
function initializeCarousel() {
    // Try multiple times with different timing
    setTimeout(() => {
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.dot');
        
        console.log('Found slides:', slides.length);
        console.log('Found dots:', dots.length);
        
        if (slides.length === 0 || dots.length === 0) {
            console.error('Carousel elements not found! Trying again...');
            setTimeout(initializeCarousel, 1000);
            return;
        }
        
        // Clear any existing interval
        if (slideInterval) {
            clearInterval(slideInterval);
        }
        
        // Reset to first slide
        currentSlideIndex = 0;
        
        // Ensure first slide is active
        showSlide(0, slides, dots);
        
        // Start auto-rotation
        slideInterval = setInterval(() => {
            nextSlide(slides, dots);
            console.log('Auto-advancing to slide:', currentSlideIndex);
        }, 5000);
        
        console.log('Carousel initialized successfully!');
        console.log('Slides:', slides.length);
        console.log('Dots:', dots.length);
        
    }, 500);
}

function nextSlide(slides, dots) {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(currentSlideIndex, slides, dots);
}

function showSlide(index, slides, dots) {
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    // Hide all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    // Show current slide
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    
    // Show current dot
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    currentSlideIndex = index;
}

// Global function for onclick handlers
function currentSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    showSlide(index - 1, slides, dots); // HTML uses 1-based indexing
}

// Enhanced Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered delay for multiple elements
                if (entry.target.classList.contains('stagggered-element')) {
                    entry.target.style.animationDelay = `${index * 0.2}s`;
                }
                
                // Add color-themed effects
                addColorThemedEffects(entry.target);
            }
        });
    }, observerOptions);

    // Section-specific animations
    setupHeroAnimations(observer);
    setupAboutAnimations(observer);
    setupServicesAnimations(observer);
    setupProjectsAnimations(observer);
    setupBlogAnimations(observer);
    setupContactAnimations(observer);
    setupFooterAnimations(observer);
}

// Color-themed effects function
function addColorThemedEffects(element) {
    // Add gold glow effect for important elements
    if (element.classList.contains('gold-emphasis') || element.classList.contains('section-title')) {
        element.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.3)';
        setTimeout(() => {
            element.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.5)';
        }, 500);
    }
    
    // Add blue glow for cards
    if (element.classList.contains('card') || element.classList.contains('value-card') || 
        element.classList.contains('service-card') || element.classList.contains('project-card') || 
        element.classList.contains('blog-card') || element.classList.contains('founder-card')) {
        element.style.boxShadow = '0 0 15px rgba(11, 29, 81, 0.2)';
        setTimeout(() => {
            element.style.boxShadow = '0 0 25px rgba(11, 29, 81, 0.4)';
        }, 300);
    }
    
    // Add rainbow border effect for special elements
    if (element.classList.contains('rainbow-border')) {
        element.style.border = '3px solid';
        element.style.borderImage = 'linear-gradient(45deg, #FFD700, #FF6B6B, #0B1D51, #4ECDC4, #FFD700) 1';
    }
}

function setupHeroAnimations(observer) {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButton = document.querySelector('.hero-content .cta-button');
    
    if (heroTitle) {
        heroTitle.classList.add('gold-emphasis');
        observer.observe(heroTitle);
    }
    
    if (heroSubtitle) {
        heroSubtitle.classList.add('slide-up-fade-animation');
        observer.observe(heroSubtitle);
    }
    
    if (heroButton) {
        heroButton.classList.add('scale-bounce-animation');
        observer.observe(heroButton);
    }
}

function setupAboutAnimations(observer) {
    // About section title with enhanced gold pulse
    const aboutTitle = document.querySelector('#about .section-title');
    if (aboutTitle) {
        aboutTitle.classList.add('enhanced-gold-pulse');
        observer.observe(aboutTitle);
    }
    
    // About description with gold shimmer
    const aboutDesc = document.querySelector('.about-description');
    if (aboutDesc) {
        aboutDesc.classList.add('gold-shimmer-animation');
        observer.observe(aboutDesc);
    }
    
    // Values cards with royal blue slide
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        card.classList.add('royal-blue-slide');
        card.classList.add('stagggered-element');
        card.style.animationDelay = `${index * 0.3}s`;
        observer.observe(card);
    });
    
    // Founders section with enhanced blue glow
    const foundersTitle = document.querySelector('.founders-title');
    if (foundersTitle) {
        foundersTitle.classList.add('enhanced-blue-glow');
        observer.observe(foundersTitle);
    }
    
    // Founder cards with gold bounce
    const founderCards = document.querySelectorAll('.founder-card');
    founderCards.forEach((card, index) => {
        card.classList.add('gold-bounce-animation');
        card.classList.add('stagggered-element');
        card.style.animationDelay = `${index * 0.4}s`;
        observer.observe(card);
    });
}

function setupServicesAnimations(observer) {
    // Services title with gold wave animation
    const servicesTitle = document.querySelector('#services .section-title');
    if (servicesTitle) {
        servicesTitle.classList.add('gold-wave-animation');
        observer.observe(servicesTitle);
    }
    
    // Service cards with royal blue rotate
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.classList.add('royal-blue-rotate');
        card.classList.add('stagggered-element');
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Services CTA button with enhanced gold pulse
    const servicesButton = document.querySelector('.services-cta .cta-button');
    if (servicesButton) {
        servicesButton.classList.add('enhanced-gold-pulse');
        observer.observe(servicesButton);
    }
}

function setupProjectsAnimations(observer) {
    // Projects title with enhanced blue glow
    const projectsTitle = document.querySelector('#projects .section-title');
    if (projectsTitle) {
        projectsTitle.classList.add('enhanced-blue-glow');
        observer.observe(projectsTitle);
    }
    
    // Project cards with royal blue float
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('royal-blue-float');
        card.classList.add('stagggered-element');
        card.style.animationDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
}

function setupBlogAnimations(observer) {
    // Blog title with gold shimmer
    const blogTitle = document.querySelector('#blog .section-title');
    if (blogTitle) {
        blogTitle.classList.add('gold-shimmer-animation');
        observer.observe(blogTitle);
    }
    
    // Blog cards with gold bounce
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach((card, index) => {
        card.classList.add('gold-bounce-animation');
        card.classList.add('stagggered-element');
        card.style.animationDelay = `${index * 0.25}s`;
        observer.observe(card);
    });
}

function setupContactAnimations(observer) {
    // Contact title with royal blue slide
    const contactTitle = document.querySelector('#contact .section-title');
    if (contactTitle) {
        contactTitle.classList.add('royal-blue-slide');
        observer.observe(contactTitle);
    }
    
    // Contact info with alternating animations
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        if (index % 2 === 0) {
            item.classList.add('gold-bounce-animation');
        } else {
            item.classList.add('royal-blue-rotate');
        }
        item.classList.add('stagggered-element');
        item.style.animationDelay = `${index * 0.2}s`;
        observer.observe(item);
    });
    
    // Contact form with enhanced gold pulse
    const contactForm = document.querySelector('.contact-form-container');
    if (contactForm) {
        contactForm.classList.add('enhanced-gold-pulse');
        observer.observe(contactForm);
    }
    
    // Map container with royal blue float
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.classList.add('royal-blue-float');
        observer.observe(mapContainer);
    }
}

function setupFooterAnimations(observer) {
    // Footer sections
    const footerSections = document.querySelectorAll('.footer-section');
    footerSections.forEach((section, index) => {
        section.classList.add('fade-in');
        section.classList.add('stagggered-element');
        section.style.animationDelay = `${index * 0.2}s`;
        observer.observe(section);
    });
}

// Navbar Functionality
function initializeNavbar() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(11, 29, 81, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(11, 29, 81, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Active nav link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 150;

        let currentPosition = window.scrollY + (window.innerHeight / 2);

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (currentPosition >= sectionTop && currentPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile Menu Functionality
function initializeMobileMenu() {
    if (!hamburger || !navMenu || !navLinks.length) {
        console.error('Mobile menu elements not found!');
        return;
    }
    
    hamburger.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
}

function toggleMobileMenu() {
    if (!navMenu || !hamburger) return;
    
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (navMenu.classList.contains('active')) {
            bar.style.transform = index === 0 ? 'rotate(-45deg) translate(-5px, 6px)' :
                                index === 1 ? 'opacity: 0' :
                                'rotate(45deg) translate(-5px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Smooth scroll for CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        if (button.getAttribute('href')?.startsWith('#')) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = button.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });
}

// Contact Form Functionality
function initializeContactForm() {
    contactForm.addEventListener('submit', handleFormSubmission);
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formObject = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        formObject[key] = value;
    }
    
    // Validate form
    if (validateForm(formObject)) {
        submitForm(formObject);
    }
}

function validateForm(data) {
    const errors = [];
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name');
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Message validation
    if (!data.message || data<｜tool▁sep｜>message.trim().length < 10) {
        errors.push('Please enter a message of at least 10 characters');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

function submitForm(data) {
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        
        // Log form data (for debugging)
        console.log('Form submitted:', data);
    }, 2000);
}

function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            ${message}
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add close functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Additional Animation CSS for notifications
const notificationCSS = `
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

.notification-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
}

.notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.notification:not(.notification-success) .notification-content::before {
    content: '⚠️ ';
    margin-right: 0.5rem;
}
`;

// Inject notification CSS
const style = document.createElement('style');
style.textContent = notificationCSS;
document.head.appendChild(style);

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization for scroll events
const debouncedScrollHandler = debounce(() => {
    // Scroll-based animations can be added here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Page load animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Hero content animation
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'all 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 500);
    }
});

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        currentSlideIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
        showSlide(currentSlideIndex);
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Focus management for accessibility
navLinks.forEach(link => {
    link.addEventListener('focus', () => {
        link.classList.add('focus-visible');
    });
    
    link.addEventListener('blur', () => {
        link.classList.remove('focus-visible');
    });
});

// Console welcome message
console.log(`
🏗️  Welcome to US Tech Projects (USTP)
🚀 Website loaded successfully
📱 Responsive design enabled
🎯 SEO optimized
⭐ Accessibility features active

For technical support or inquiries:
📧 Email: founders@ustechprojects.com
📞 Phone: +91 9307047341
🌐 Website: https://ustechprojects.com
`);
