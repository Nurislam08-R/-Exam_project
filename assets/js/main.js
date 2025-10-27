// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Active navigation state
    setActiveNavLink();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize scroll animations
    initializeScrollAnimations();
});

// Set active state for current page in navigation
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Add smooth scroll animation to elements with .scroll-trigger class
function initializeScrollAnimations() {
    const scrollTriggers = document.querySelectorAll('.scroll-trigger');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animate');
            }
        });
    }, { threshold: 0.1 });
    
    scrollTriggers.forEach(trigger => scrollObserver.observe(trigger));
}

// Progressive enhancement: Add smooth scrolling to anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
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

// Handle mobile menu closure when clicking outside
document.addEventListener('click', function(e) {
    const navbar = document.querySelector('.navbar-collapse');
    const toggleButton = document.querySelector('.navbar-toggler');
    
    if (navbar.classList.contains('show') && 
        !navbar.contains(e.target) && 
        !toggleButton.contains(e.target)) {
        navbar.classList.remove('show');
    }
});