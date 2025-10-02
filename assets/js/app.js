/**
 * Bright View UPVC - Main Application JavaScript
 * Custom framework with modern features
 */

// Custom Framework: BrightView App
class BrightViewApp {
    constructor() {
        this.init();
        this.bindEvents();
        this.initializeComponents();
    }

    // Initialize the application
    init() {
        console.log('🏠 Bright View UPVC - Application Initialized');
        this.setupServiceWorker();
        this.initializeIntersectionObserver();
        this.initializePerformanceMonitoring();
    }

    // Event Binding System
    bindEvents() {
        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', () => {
            this.handleDOMLoad();
        });

        // Window Load
        window.addEventListener('load', () => {
            this.handleWindowLoad();
        });

        // Scroll Events
        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
        }, 16)); // 60fps

        // Resize Events
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));

        // Navigation Events
        this.bindNavigationEvents();
        
        // Form Events
        this.bindFormEvents();
        
        // Gallery Events
        this.bindGalleryEvents();
    }

    // Initialize Components
    initializeComponents() {
        this.navigation = new NavigationController();
        this.carousel = new CarouselController();
        this.heroCarousel = new HeroCarouselController();
        this.forms = new FormController();
        this.animations = new AnimationController();
        this.modal = new ModalController();
    }

    // Handle DOM Load
    handleDOMLoad() {
        this.animations.initFadeInAnimations();
        this.initMobileMenu();
        this.initBackToTop();
        this.initVideoControls();
        this.initImageLightbox();
        this.initializeScrollAnimations();
    }

    // Handle Window Load
    handleWindowLoad() {
        this.hideLoader();
        this.animations.startHeroAnimations();
    }

    // Handle Scroll Events
    handleScroll() {
        this.updateHeaderState();
        this.updateBackToTopVisibility();
        this.navigation.updateActiveNavigation();
        this.animations.handleScrollAnimations();
    }

    // Handle Resize Events
    handleResize() {
        this.carousel.handleResize();
        this.modal.handleResize();
    }

    // Navigation Event Binding
    bindNavigationEvents() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.smoothScrollTo(targetId);
            });
        });
    }

    // Form Event Binding
    bindFormEvents() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.forms.handleContactSubmission(contactForm);
            });
        }
    }

    // Gallery Event Binding
    bindGalleryEvents() {
        const galleryPrev = document.querySelector('.gallery-prev');
        const galleryNext = document.querySelector('.gallery-next');
        
        if (galleryPrev) {
            galleryPrev.addEventListener('click', () => {
                this.carousel.previousSlide();
            });
        }
        
        if (galleryNext) {
            galleryNext.addEventListener('click', () => {
                this.carousel.nextSlide();
            });
        }
    }

    // Mobile Menu Management
    initMobileMenu() {
        this.mobileMenuOpen = false;
    }

    toggleMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        
        if (mobileMenu && mobileMenuBtn) {
            this.mobileMenuOpen = !this.mobileMenuOpen;
            
            if (this.mobileMenuOpen) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('animate-fadeIn');
                mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('animate-fadeIn');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    }

    // Header State Management
    updateHeaderState() {
        const header = document.getElementById('header');
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    // Back to Top Button
    initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                this.smoothScrollTo('#home');
            });
        }
    }

    updateBackToTopVisibility() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.visibility = 'visible';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.visibility = 'hidden';
            }
        }
    }

    // Initialize scroll animations
    initializeScrollAnimations() {
        // Add fade-in class to elements that should animate
        const animatedElements = document.querySelectorAll('.product-card, .service-card, .testimonial-card');
        animatedElements.forEach(el => {
            el.classList.add('fade-in');
        });

        // Create intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all animated elements
        animatedElements.forEach(el => observer.observe(el));
    }

    // Video Controls
    initVideoControls() {
        const video = document.querySelector('.hero-video-container video');
        const videoToggle = document.getElementById('video-toggle');
        
        if (video && videoToggle) {
            videoToggle.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    videoToggle.innerHTML = '<i class="fas fa-pause text-sm"></i>';
                } else {
                    video.pause();
                    videoToggle.innerHTML = '<i class="fas fa-play text-sm"></i>';
                }
            });

            // Auto-pause on mobile to save bandwidth
            if (window.innerWidth < 768) {
                video.pause();
                videoToggle.innerHTML = '<i class="fas fa-play text-sm"></i>';
            }
        }
    }

    // Image Lightbox for Gallery
    initImageLightbox() {
        const galleryImages = document.querySelectorAll('.gallery-item img');
        
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                this.openImageLightbox(img.src, img.alt);
            });
        });
    }

    openImageLightbox(src, alt) {
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4';
        lightbox.innerHTML = `
            <div class="relative max-w-4xl max-h-full">
                <img src="${src}" alt="${alt}" class="max-w-full max-h-full object-contain rounded-lg">
                <button class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 transition-colors" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
                <div class="absolute bottom-4 left-4 right-4 text-white text-center bg-black/50 backdrop-blur-sm rounded-lg p-3">
                    <p class="text-sm">${alt}</p>
                </div>
            </div>
        `;

        document.body.appendChild(lightbox);

        // Close on click outside
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
            }
        });

        // Close on escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                lightbox.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    // Smooth Scrolling
    smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Hide Loader
    hideLoader() {
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
    }

    // Service Worker Setup
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('🔧 Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('❌ Service Worker registration failed:', error);
                });
        }
    }

    // Intersection Observer for Animations
    initializeIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements
        document.querySelectorAll('.fade-in').forEach(element => {
            this.observer.observe(element);
        });
    }

    // Performance Monitoring
    initializePerformanceMonitoring() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    console.log('📊 Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
                }, 0);
            });
        }
    }

    // Utility Functions
    throttle(func, delay) {
        let timeoutId;
        let lastExecTime = 0;
        return function (...args) {
            const currentTime = Date.now();
            
            if (currentTime - lastExecTime > delay) {
                func.apply(this, args);
                lastExecTime = currentTime;
            } else {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    func.apply(this, args);
                    lastExecTime = Date.now();
                }, delay - (currentTime - lastExecTime));
            }
        };
    }

    debounce(func, delay) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }
}

// Navigation Controller
class NavigationController {
    constructor() {
        this.currentSection = 'home';
        this.sections = ['home', 'about', 'products', 'services', 'gallery', 'contact'];
    }

    updateActiveNavigation() {
        const scrollPosition = window.scrollY + 100;
        
        this.sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            const navLink = document.querySelector(`a[href="#${sectionId}"]`);
            
            if (section && navLink) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    // Remove active class from all nav links
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    
                    // Add active class to current nav link
                    navLink.classList.add('active');
                    this.currentSection = sectionId;
                }
            }
        });
    }
}

// Mobile-First Carousel Controller
class CarouselController {
    constructor() {
        this.currentSlide = 0;
        this.mobileContainer = document.getElementById('gallery-container-mobile');
        this.totalSlides = this.mobileContainer ? this.mobileContainer.querySelectorAll('.gallery-slide').length : 0;
        this.autoPlayInterval = null;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.isDragging = false;
        this.minSwipeDistance = 50;
        
        this.init();
    }

    init() {
        if (!this.mobileContainer) return;
        
        this.setupTouchEvents();
        this.setupMobileIndicators();
        this.setupMobileNavigation();
        this.updateSlidePosition();
        this.startAutoPlay();
    }

    setupTouchEvents() {
        // Touch events for mobile swipe
        this.mobileContainer.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        }, { passive: true });

        this.mobileContainer.addEventListener('touchmove', (e) => {
            this.handleTouchMove(e);
        }, { passive: true });

        this.mobileContainer.addEventListener('touchend', (e) => {
            this.handleTouchEnd(e);
        }, { passive: true });

        // Mouse events for desktop drag
        this.mobileContainer.addEventListener('mousedown', (e) => {
            this.handleMouseDown(e);
        });

        this.mobileContainer.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });

        this.mobileContainer.addEventListener('mouseup', (e) => {
            this.handleMouseUp(e);
        });

        this.mobileContainer.addEventListener('mouseleave', (e) => {
            this.handleMouseUp(e);
        });
    }

    handleTouchStart(e) {
        this.touchStartX = e.touches[0].clientX;
        this.stopAutoPlay();
    }

    handleTouchMove(e) {
        this.touchEndX = e.touches[0].clientX;
    }

    handleTouchEnd(e) {
        this.handleSwipe();
        this.startAutoPlay();
    }

    handleMouseDown(e) {
        this.isDragging = true;
        this.touchStartX = e.clientX;
        this.mobileContainer.style.cursor = 'grabbing';
        this.stopAutoPlay();
    }

    handleMouseMove(e) {
        if (!this.isDragging) return;
        this.touchEndX = e.clientX;
    }

    handleMouseUp(e) {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.mobileContainer.style.cursor = 'grab';
        this.handleSwipe();
        this.startAutoPlay();
    }

    handleSwipe() {
        const swipeDistance = this.touchStartX - this.touchEndX;
        
        if (Math.abs(swipeDistance) > this.minSwipeDistance) {
            if (swipeDistance > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }

    setupMobileIndicators() {
        const indicators = document.querySelectorAll('#gallery-indicators-mobile [data-slide]');
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });
    }

    setupMobileNavigation() {
        const prevBtn = document.querySelector('.gallery-prev-mobile');
        const nextBtn = document.querySelector('.gallery-next-mobile');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousSlide());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
        }
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateSlidePosition();
        this.updateIndicators();
        this.resetAutoPlay();
    }

    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlidePosition();
        this.updateIndicators();
        this.resetAutoPlay();
    }

    goToSlide(slideIndex) {
        this.currentSlide = slideIndex;
        this.updateSlidePosition();
        this.updateIndicators();
        this.resetAutoPlay();
    }

    updateSlidePosition() {
        if (this.mobileContainer) {
            const translateX = -this.currentSlide * 100;
            this.mobileContainer.style.transform = `translateX(${translateX}%)`;
        }
    }

    updateIndicators() {
        const indicators = document.querySelectorAll('#gallery-indicators-mobile [data-slide]');
        indicators.forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.classList.remove('bg-white/40');
                indicator.classList.add('bg-white/70');
            } else {
                indicator.classList.remove('bg-white/70');
                indicator.classList.add('bg-white/40');
            }
        });
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 6000); // Change slide every 6 seconds
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    handleResize() {
        this.updateSlidePosition();
    }
}

// Form Controller
class FormController {
    constructor() {
        this.setupValidation();
    }

    setupValidation() {
        // Add input event listeners for real-time validation
        document.querySelectorAll('input, textarea, select').forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });

            field.addEventListener('input', () => {
                this.clearFieldError(field);
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\+]?[0-9]{10,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }

    showFieldValidation(field, isValid, errorMessage) {
        // Remove existing error elements
        this.clearFieldError(field);

        if (!isValid) {
            field.classList.add('border-red-500');
            
            // Create error message element
            const errorElement = document.createElement('div');
            errorElement.className = 'text-red-500 text-sm mt-1 field-error';
            errorElement.textContent = errorMessage;
            
            // Insert error message after the field
            field.parentNode.insertBefore(errorElement, field.nextSibling);
        } else {
            field.classList.remove('border-red-500');
            field.classList.add('border-green-500');
        }
    }

    clearFieldError(field) {
        field.classList.remove('border-red-500', 'border-green-500');
        
        // Remove error message
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    async handleContactSubmission(form) {
        const formData = new FormData(form);
        const fields = form.querySelectorAll('input, textarea, select');
        
        // Validate all fields
        let allValid = true;
        fields.forEach(field => {
            if (!this.validateField(field)) {
                allValid = false;
            }
        });

        if (!allValid) {
            this.showNotification('Please fix the errors before submitting', 'error');
            return;
        }

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitButton.disabled = true;

        try {
            // Simulate API call (replace with actual endpoint)
            await this.simulateFormSubmission(formData);
            
            // Success
            this.showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            form.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Failed to send message. Please try again.', 'error');
        } finally {
            // Reset button state
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }

    simulateFormSubmission(formData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success (90% chance)
                if (Math.random() > 0.1) {
                    resolve({ success: true });
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 2000);
        });
    }

    showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-md ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2"></i>
                <span>${message}</span>
                <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        document.body.appendChild(notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Animation Controller
class AnimationController {
    constructor() {
        this.initScrollAnimations();
    }

    initFadeInAnimations() {
        // Add fade-in class to elements that should animate
        const animatedElements = [
            '.product-card',
            '.service-card',
            '#about .space-y-6',
            '#contact .space-y-6'
        ];

        animatedElements.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                element.classList.add('fade-in');
            });
        });
    }

    startHeroAnimations() {
        // Hero section entrance animation
        const heroElements = document.querySelectorAll('#home .space-y-6 > *');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);
        });
    }

    initScrollAnimations() {
        // Parallax effect for hero background elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    handleScrollAnimations() {
        // Additional scroll-based animations can be added here
        this.animateCounters();
    }

    animateCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            if (!counter.animated && this.isElementInViewport(counter)) {
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
                counter.animated = true;
            }
        });
    }

    isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
}

// Enhanced Modal Controller with Proper Event Handling
class ModalController {
    constructor() {
        this.activeModal = null;
        this.bindEvents();
    }

    bindEvents() {
        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activeModal) {
                this.closeModal();
            }
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            this.activeModal = modal;
            
            // Add backdrop click handler
            this.addBackdropClickHandler(modal);
        }
    }

    addBackdropClickHandler(modal) {
        // Remove any existing backdrop handlers
        modal.removeEventListener('click', this.backdropClickHandler);
        
        // Create new backdrop click handler
        this.backdropClickHandler = (e) => {
            // Check if clicked directly on the modal backdrop (not on modal content)
            if (e.target === modal) {
                this.closeModal();
            }
        };
        
        modal.addEventListener('click', this.backdropClickHandler);
    }

    closeModal(modalId = null) {
        const modal = modalId ? document.getElementById(modalId) : this.activeModal;
        
        if (modal) {
            // Add fade-out animation
            modal.style.animation = 'fadeOut 0.2s ease-out';
            
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = 'auto';
                modal.style.animation = '';
                
                // Remove event listeners
                if (this.backdropClickHandler) {
                    modal.removeEventListener('click', this.backdropClickHandler);
                }
                
                if (this.activeModal === modal) {
                    this.activeModal = null;
                }
            }, 200);
        }
    }

    closeAllModals() {
        const modals = document.querySelectorAll('[id$="-modal"]');
        modals.forEach(modal => {
            if (!modal.classList.contains('hidden')) {
                this.closeModal(modal.id);
            }
        });
    }

    handleResize() {
        // Handle modal resize for responsive design
        if (this.activeModal) {
            const modalContent = this.activeModal.querySelector('.bg-white');
            if (modalContent && window.innerWidth < 640) {
                modalContent.style.margin = '1rem';
                modalContent.style.maxWidth = 'calc(100vw - 2rem)';
            }
        }
    }
}

// Initialize Application
const app = new BrightViewApp();

// Export for global access
window.BrightViewApp = app;

// Additional Utility Functions
const Utils = {
    // Format phone number
    formatPhoneNumber(phoneNumber) {
        const cleaned = ('' + phoneNumber).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return '(' + match[1] + ') ' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Generate unique ID
    generateId() {
        return 'id_' + Math.random().toString(36).substr(2, 9);
    },

    // Local storage helpers
    storage: {
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {
                console.warn('LocalStorage not available');
            }
        },
        
        get(key) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : null;
            } catch (e) {
                console.warn('LocalStorage not available');
                return null;
            }
        },
        
        remove(key) {
            try {
                localStorage.removeItem(key);
            } catch (e) {
                console.warn('LocalStorage not available');
            }
        }
    }
};

// Hero Mobile Carousel Controller
class HeroCarouselController {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 3;
        this.container = document.getElementById('hero-mobile-carousel');
        this.indicators = document.querySelectorAll('[data-hero-slide]');
        this.autoPlayInterval = null;
        
        if (this.container && window.innerWidth < 1024) {
            this.init();
        }
    }

    init() {
        this.setupAutoPlay();
        this.setupIndicators();
        this.setupTouchEvents();
    }

    setupAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000);
    }

    setupIndicators() {
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });
    }

    setupTouchEvents() {
        let startX = 0;
        let endX = 0;

        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this.stopAutoPlay();
        });

        this.container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
            this.startAutoPlay();
        });
    }

    handleSwipe(startX, endX) {
        const diff = startX - endX;
        const minSwipeDistance = 50;

        if (Math.abs(diff) > minSwipeDistance) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateSlidePosition();
        this.updateIndicators();
    }

    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlidePosition();
        this.updateIndicators();
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlidePosition();
        this.updateIndicators();
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    updateSlidePosition() {
        if (this.container) {
            const translateX = -this.currentSlide * 100;
            this.container.style.transform = `translateX(${translateX}%)`;
        }
    }

    updateIndicators() {
        this.indicators.forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            } else {
                indicator.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
            }
        });
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Make utilities globally available
window.Utils = Utils;