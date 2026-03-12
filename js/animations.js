// ============================================
// NEXUS AI - Animations JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initHoverAnimations();
    initSpecialEffects();
    initStaggerAnimations();
});

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if (!animatedElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay based on element index in viewport
                const delay = getAnimationDelay(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                
                // Optional: unobserve after animation
                if (!entry.target.hasAttribute('data-repeat')) {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

function getAnimationDelay(el) {
    // Get parent's stagger delay or individual delay
    const parent = el.parentElement;
    const siblings = parent ? parent.querySelectorAll('[data-animate]') : [];
    const index = Array.from(siblings).indexOf(el);
    
    if (parent && parent.classList.contains('stagger-children')) {
        return index * 100;
    }
    
    return parseInt(el.getAttribute('data-delay')) || 0;
}

// ============================================
// Hover Animations
// ============================================
function initHoverAnimations() {
    // Card hover effects
    const cards = document.querySelectorAll('.bento-card, .testimonial-card, .card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            // Add subtle 3D tilt effect
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-8px)';
        });
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });
    
    // Button hover sound effect (optional - disabled by default)
    // const buttons = document.querySelectorAll('.btn');
    // buttons.forEach(btn => {
    //     btn.addEventListener('mouseenter', () => playHoverSound());
    // });
}

// ============================================
// Special Effects
// ============================================
function initSpecialEffects() {
    // Magnetic button effect
    const magneticButtons = document.querySelectorAll('.btn-primary, .nav-cta');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // Gradient text animation on scroll
    const gradientText = document.querySelectorAll('.text-gradient, .title-accent');
    
    gradientText.forEach(text => {
        text.style.backgroundSize = '200% 200%';
        text.style.animation = 'gradientShift 3s ease infinite';
    });
    
    // Smooth reveal for sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        sectionObserver.observe(section);
    });
}

// ============================================
// Stagger Animations
// ============================================
function initStaggerAnimations() {
    // Stagger animations for grid items
    const staggerGrids = document.querySelectorAll('.bento-grid, .testimonials-grid');
    
    staggerGrids.forEach(grid => {
        const items = grid.querySelectorAll('.bento-card, .testimonial-card');
        
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const items = entry.target.querySelectorAll('.bento-card, .testimonial-card');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(grid);
    });
}

// ============================================
// Advanced Animation Controllers
// ============================================

// Create custom scroll animation
function createScrollAnimation(element, options = {}) {
    const defaults = {
        start: 'top 80%',
        end: 'top 20%',
        property: 'opacity',
        startValue: 0,
        endValue: 1
    };
    
    const config = { ...defaults, ...options };
    
    // This would use GSAP or similar in a real implementation
    // For now, we'll use Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const progress = 1 - (entry.boundingClientRect.top / window.innerHeight);
            const value = config.startValue + (config.endValue - config.startValue) * Math.max(0, Math.min(1, progress));
            
            entry.target.style[config.property] = value;
        });
    }, { threshold: [0, 1] });
    
    observer.observe(element);
    
    return observer;
}

// Parallax effect controller
class ParallaxController {
    constructor() {
        this.elements = [];
        this.ticking = false;
        
        window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    }
    
    add(element, speed = 0.5) {
        this.elements.push({ element, speed });
    }
    
    onScroll() {
        if (!this.ticking) {
            requestAnimationFrame(() => this.update());
            this.ticking = true;
        }
    }
    
    update() {
        const scrollY = window.pageYOffset;
        
        this.elements.forEach(({ element, speed }) => {
            const yPos = scrollY * speed;
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        this.ticking = false;
    }
}

// Initialize global parallax controller
window.parallaxController = new ParallaxController();

// Add parallax to hero elements
document.addEventListener('DOMContentLoaded', () => {
    const heroGlow1 = document.querySelector('.hero-glow-1');
    const heroGlow2 = document.querySelector('.hero-glow-2');
    
    if (heroGlow1) window.parallaxController.add(heroGlow1, -0.1);
    if (heroGlow2) window.parallaxController.add(heroGlow2, -0.15);
});

// Cursor follower effect (optional)
class CursorFollower {
    constructor() {
        this.cursor = null;
        this.init();
    }
    
    init() {
        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor-follower';
        this.cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(99, 102, 241, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease, opacity 0.3s ease;
            display: none;
        `;
        
        document.body.appendChild(this.cursor);
        
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
        });
        
        // Show on hover over interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
                this.cursor.style.borderColor = 'rgba(99, 102, 241, 0.8)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.cursor.style.borderColor = 'rgba(99, 102, 241, 0.5)';
            });
        });
    }
}

// Uncomment to enable cursor follower
// document.addEventListener('DOMContentLoaded', () => {
//     new CursorFollower();
// });

// ============================================
// Performance Optimizations
// ============================================

// Lazy load images with animation
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Run lazy load
lazyLoadImages();

// ============================================
// Animation Utilities
// ============================================

// Trigger reflow for CSS animations
function triggerReflow(element) {
    void element.offsetWidth;
}

// Animate CSS properties
function animateProperty(element, property, from, to, duration = 1000) {
    const start = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing
        const ease = 1 - Math.pow(1 - progress, 3);
        const value = from + (to - from) * ease;
        
        element.style[property] = value;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Make functions globally available
window.AnimationUtils = {
    createScrollAnimation,
    ParallaxController,
    triggerReflow,
    animateProperty
};