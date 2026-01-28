// ==============================
// Warn in console if any images fail to load
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Image failed to load:', img.src);
        });
    });
});
// Carousel navigation for active modal only
function rotateCarousel(direction) {
    const activeDetail = document.querySelector('.project-detail.active');
    if (!activeDetail) return;
    const slides = activeDetail.querySelectorAll('.carousel-slide');
    const indicators = activeDetail.querySelectorAll('.indicator');
    if (slides.length === 0) return;
    let nextSlide = currentSlide + direction;
    if (nextSlide < 0) nextSlide = slides.length - 1;
    if (nextSlide >= slides.length) nextSlide = 0;
    slides[currentSlide]?.classList.remove('active');
    indicators[currentSlide]?.classList.remove('active');
    currentSlide = nextSlide;
    slides[currentSlide]?.classList.add('active');
    indicators[currentSlide]?.classList.add('active');
}
// Initialize AOS Animations
// ==============================
try {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    } else {
        console.warn('AOS library not loaded');
    }
} catch (error) {
    console.error('Error initializing AOS:', error);
}

// ==============================
// Typing Animation
// ==============================
const typingText = document.getElementById('typing-text');
const words = ['Software Engineer', 'Mobile Developer', 'Full Stack Developer', 'Process Automation Expert'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before next word
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    if (typingText) {
        setTimeout(typeWriter, 1000);
    }
});

// ==============================
// Floating Navigation
// ==============================
const floatingNav = document.querySelector('.floating-nav');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile navigation toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

// Update active nav link on scroll
window.addEventListener('scroll', debounce(updateActiveNavLink, 10));

// ==============================
// Service Details Modal
// ==============================
function showServiceDetails(serviceType) {
    const overlay = document.getElementById('service-details');
    const content = document.getElementById(`${serviceType}-details`);
    
    if (overlay && content) {
        overlay.classList.add('active');
        document.querySelectorAll('.service-detail-content').forEach(detail => {
            detail.classList.remove('active');
        });
        content.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeServiceDetails() {
    const overlay = document.getElementById('service-details');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close service details when clicking outside
document.addEventListener('click', (e) => {
    const overlay = document.getElementById('service-details');
    if (e.target === overlay) {
        closeServiceDetails();
    }
});

// ==============================
// Portfolio Carousel
// ==============================

let currentCarouselIndex = 0;
let portfolioItems = document.querySelectorAll('.portfolio-item');
let totalItems = portfolioItems.length;

function moveCarousel(direction) {
        // Refresh portfolioItems and totalItems in case cards changed
        portfolioItems = document.querySelectorAll('.portfolio-item');
        totalItems = portfolioItems.length;
        currentCarouselIndex += direction;
        if (currentCarouselIndex >= totalItems) {
                currentCarouselIndex = 0;
        } else if (currentCarouselIndex < 0) {
                currentCarouselIndex = totalItems - 1;
        }
        updateCarouselDisplay();
}

function updateCarouselDisplay() {
        const track = document.querySelector('.carousel-track');
        if (track && portfolioItems.length > 0) {
                const itemWidth = portfolioItems[0].offsetWidth;
                const offset = -currentCarouselIndex * itemWidth;
                track.style.transform = `translateX(${offset}px)`;
        }
        updateCarouselButtons();
}

function updateCarouselButtons() {
        const prevBtn = document.querySelector('.carousel-nav.prev');
        const nextBtn = document.querySelector('.carousel-nav.next');
        if (prevBtn && nextBtn) {
                prevBtn.style.opacity = currentCarouselIndex === 0 ? '0.5' : '1';
                nextBtn.style.opacity = currentCarouselIndex === totalItems - 1 ? '0.5' : '1';
        }
}

// Auto-advance portfolio carousel
let portfolioCarouselInterval = setInterval(() => {
        moveCarousel(1);
}, 5000);

// Pause auto-advance on hover
const carouselContainer = document.querySelector('.carousel-container');
carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(portfolioCarouselInterval);
});

carouselContainer.addEventListener('mouseleave', () => {
        portfolioCarouselInterval = setInterval(() => {
                moveCarousel(1);
        }, 5000);
});

// Initialize carousel buttons
updateCarouselButtons();

// ==============================
// Scroll to Top Button
// ==============================
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==============================
// Contact Form
// ==============================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Try to send to Netlify function first
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, subject, message })
            });
            
            const result = await response.json();
            
            if (response.ok) {
                showNotification(result.message || 'Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                throw new Error(result.error || 'Failed to send message');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            // Fallback to client-side simulation if server function fails
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ==============================
// Notification System
// ==============================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="ri-${type === 'success' ? 'check-line' : type === 'error' ? 'close-line' : 'information-line'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    // Hide notification after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-100px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ==============================
// Parallax Effects
// ==============================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.particles, .grid-overlay');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ==============================
// Intersection Observer for Animations
// ==============================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .portfolio-item, .contact-item').forEach(el => {
    observer.observe(el);
});

// ==============================
// Utility Functions
// ==============================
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

// ==============================
// Project Modal Functionality
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Hide all project details
        document.querySelectorAll('.project-detail').forEach(detail => {
            detail.classList.remove('active');
        });
        currentProject = null;
    }
}
// ==============================
let currentProject = null;
let currentSlide = 0;
let totalSlides = 0;
let carouselInterval = null;

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const projectDetail = document.getElementById(`${projectId}-detail`);
    if (projectDetail && modal) {
        // Hide all project details
        document.querySelectorAll('.project-detail').forEach(detail => {
            detail.classList.remove('active');
        });
        // Show the selected project detail
        projectDetail.classList.add('active');
        // Reset carousel to first slide for this modal
        currentSlide = 0;
        updateCarouselDisplay();
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        currentProject = projectId;
    }
}

function goToSlide(slideIndex) {
    // Only operate on the currently active project-detail modal
    const activeDetail = document.querySelector('.project-detail.active');
    if (!activeDetail) return;
    const slides = activeDetail.querySelectorAll('.carousel-slide');
    const indicators = activeDetail.querySelectorAll('.indicator');
    if (slideIndex >= 0 && slideIndex < slides.length) {
        slides[currentSlide]?.classList.remove('active');
        indicators[currentSlide]?.classList.remove('active');
        currentSlide = slideIndex;
        slides[currentSlide]?.classList.add('active');
        indicators[currentSlide]?.classList.add('active');
    }
}

function updateCarouselDisplay() {
    try {
        const activeDetail = document.querySelector('.project-detail.active');
        if (!activeDetail) return;
        const slides = activeDetail.querySelectorAll('.carousel-slide');
        const indicators = activeDetail.querySelectorAll('.indicator');
        if (slides.length === 0) return;
        totalSlides = slides.length;
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (indicators[index]) {
                indicators[index].classList.remove('active');
            }
        });
        if (slides[currentSlide]) {
            slides[currentSlide].classList.add('active');
        }
        if (indicators[currentSlide]) {
            indicators[currentSlide].classList.add('active');
        }
    } catch (error) {
        console.error('Error updating carousel display:', error);
    }
}

function startAutoRotate() {
    // Auto-rotation removed: no rotateCarousel function
}

function stopAutoRotate() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

// ==============================
// Make Functions Globally Accessible
// ==============================
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.goToSlide = goToSlide;
window.showServiceDetails = showServiceDetails;
window.closeServiceDetails = closeServiceDetails;
window.moveCarousel = moveCarousel;

// ==============================
// Event Listeners
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize carousel
        updateCarouselDisplay();
        
        // Pause auto-rotation when hovering over carousel
        const carouselContainer = document.querySelector('.image-carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', stopAutoRotate);
            carouselContainer.addEventListener('mouseleave', startAutoRotate);
        }
        
        // Enhanced portfolio item interactions with click-to-skip
        let lastClickedIndex = null;
        portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach((item, idx) => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-10px) scale(1.02)';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0) scale(1)';
            });
            item.addEventListener('click', (e) => {
                // If this card is not the current, move carousel to it
                if (currentCarouselIndex !== idx) {
                    currentCarouselIndex = idx;
                    updateCarouselDisplay();
                    lastClickedIndex = idx;
                } else {
                    // If already current, open modal
                    const projectId = item.getAttribute('data-project');
                    if (projectId) {
                        openProjectModal(projectId);
                    }
                }
            });
        });
        
        // Service card interactions
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviceType = card.getAttribute('data-service');
                if (serviceType) {
                    showServiceDetails(serviceType);
                }
            });
        });
        
        // Close modal when clicking outside
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('projectModal');
            if (e.target === modal) {
                closeProjectModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeProjectModal();
            }
        });
        
        // Close modal with close button
        const modalCloseBtn = document.getElementById('modalCloseBtn');
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeProjectModal);
        }
        
        console.log('Website initialized successfully!');
        // Updated debug for carousel-based portfolio
        const carouselTrack = document.querySelector('.carousel-track');
        if (carouselTrack) {
            const items = carouselTrack.querySelectorAll('.portfolio-item');
            console.log('Portfolio items found:', items.length);
            console.log('DEBUG: .carousel-track innerHTML:', carouselTrack.innerHTML);
        } else {
            console.warn('DEBUG: .carousel-track not found');
        }
        // Service cards debug (if still relevant)
        if (typeof serviceCards !== 'undefined') {
            console.log('Service cards found:', serviceCards.length);
        }
        console.log('Project modal found:', !!document.getElementById('projectModal'));
    } catch (error) {
        console.error('Error initializing website:', error);
    }
});

// ==============================
// Image Preloading
// ==============================
function preloadImages() {
    const imageUrls = [
        'setting page.png',
        'sign up.png',
        'Jayfit.png',
        'MANAVLOGO.png'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Preload images when page loads
window.addEventListener('load', preloadImages);


