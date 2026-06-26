// ==========================================
// Utility Functions
// ==========================================

class LocalStorage {
    static set(key, value) {
        localStorage.setItem(key, value);
    }

    static get(key, defaultValue = null) {
        const value = localStorage.getItem(key);
        return value !== null ? value : defaultValue;
    }
}

// ==========================================
// Language Manager
// ==========================================

class LanguageManager {
    constructor() {
        this.currentLang = LocalStorage.get('language', 'zh');
        this.init();
    }

    init() {
        this.applyLanguage(this.currentLang);
        this.setupToggle();
    }

    setupToggle() {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'zh' ? 'en' : 'zh';
        LocalStorage.set('language', this.currentLang);
        this.applyLanguage(this.currentLang);
    }

    applyLanguage(lang) {
        document.documentElement.lang = lang;
        
        const elements = document.querySelectorAll('[data-zh][data-en]');
        elements.forEach(el => {
            const text = lang === 'zh' ? el.dataset.zh : el.dataset.en;
            el.textContent = text;
        });

        // Update toggle button text
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            const toggleText = langToggle.querySelector('.lang-text');
            if (toggleText) {
                toggleText.textContent = lang === 'zh' ? 'EN' : '中文';
            }
        }
    }
}

// ==========================================
// Theme Manager
// ==========================================

class ThemeManager {
    constructor() {
        this.currentTheme = LocalStorage.get('theme', 'light');
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupToggle();
        this.watchSystemTheme();
    }

    setupToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        LocalStorage.set('theme', this.currentTheme);
        this.applyTheme(this.currentTheme);
    }

    applyTheme(theme) {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            if (themeToggle) {
                themeToggle.querySelector('.theme-icon').textContent = '☀️';
            }
        } else {
            body.classList.remove('dark-mode');
            if (themeToggle) {
                themeToggle.querySelector('.theme-icon').textContent = '🌙';
            }
        }
    }

    watchSystemTheme() {
        if (window.matchMedia) {
            const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
            darkModeQuery.addEventListener('change', (e) => {
                const theme = e.matches ? 'dark' : 'light';
                if (LocalStorage.get('theme') === null) {
                    this.currentTheme = theme;
                    this.applyTheme(theme);
                }
            });
        }
    }
}

// ==========================================
// GSAP Animations
// ==========================================

class AnimationManager {
    static init() {
        this.registerScrollTrigger();
        this.animateHeroElements();
        this.animateSectionElements();
        this.setupScrollAnimations();
        this.setupButtonAnimations();
        this.setupCardAnimations();
    }

    static registerScrollTrigger() {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
    }

    static animateHeroElements() {
        if (typeof gsap === 'undefined') return;

        const tl = gsap.timeline();

        tl.fromTo(
            '.profile-circle',
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out' },
            0
        );

        tl.fromTo(
            '.hero-badge',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.1
        );

        tl.fromTo(
            '.hero-title',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.2
        );

        tl.fromTo(
            '.hero-subtitle, .hero-description',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.3
        );

        tl.fromTo(
            '.hero-stats',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.4
        );

        tl.fromTo(
            '.hero-cta',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
            0.5
        );
    }

    static animateSectionElements() {
        if (typeof gsap === 'undefined') return;

        this.animateOnScroll('.interest-card', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });

        this.animateOnScroll('.achievement-card', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });

        this.animateOnScroll('.timeline-item', {
            x: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });

        this.animateOnScroll('.contact-card', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });

        this.animateOnScroll('.section-title', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out'
        });
    }

    static animateOnScroll(selector, fromProps) {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        const elements = document.querySelectorAll(selector);
        
        elements.forEach(element => {
            gsap.fromTo(
                element,
                fromProps,
                {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        end: 'top 50%',
                        scrub: 0.5,
                        markers: false
                    },
                    y: 0,
                    x: 0,
                    opacity: 1,
                    duration: fromProps.duration || 0.8
                }
            );
        });
    }

    static setupScrollAnimations() {
        if (typeof gsap === 'undefined') return;

        // Parallax effect on profile circle
        gsap.to('.profile-circle', {
            y: 100,
            opacity: 0.5,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
                markers: false
            }
        });
    }

    static setupButtonAnimations() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                if (typeof gsap !== 'undefined') {
                    gsap.to(this, {
                        duration: 0.3,
                        scale: 1.05,
                        ease: 'power2.out'
                    });
                }
            });

            button.addEventListener('mouseleave', function() {
                if (typeof gsap !== 'undefined') {
                    gsap.to(this, {
                        duration: 0.3,
                        scale: 1,
                        ease: 'power2.out'
                    });
                }
            });

            button.addEventListener('click', function() {
                if (typeof gsap !== 'undefined') {
                    gsap.to(this, {
                        duration: 0.2,
                        scale: 0.95,
                        ease: 'power2.out',
                        onComplete: () => {
                            gsap.to(this, {
                                duration: 0.2,
                                scale: 1,
                                ease: 'power2.out'
                            });
                        }
                    });
                }
            });
        });
    }

    static setupCardAnimations() {
        const cards = document.querySelectorAll('.interest-card, .achievement-card, .stat, .contact-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                if (typeof gsap !== 'undefined') {
                    gsap.to(this, {
                        duration: 0.3,
                        y: -10,
                        ease: 'power2.out'
                    });
                }
            });

            card.addEventListener('mouseleave', function() {
                if (typeof gsap !== 'undefined') {
                    gsap.to(this, {
                        duration: 0.3,
                        y: 0,
                        ease: 'power2.out'
                    });
                }
            });
        });
    }
}

// ==========================================
// Navigation and Scroll Behavior
// ==========================================

class NavigationManager {
    static init() {
        this.setupSmoothScroll();
        this.setupNavigation();
    }

    static setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(window, {
                            duration: 1,
                            scrollTo: target,
                            ease: 'power2.inOut'
                        });
                    } else {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    static setupNavigation() {
        const scrollBtn = document.getElementById('scrollBtn');
        
        if (scrollBtn) {
            scrollBtn.addEventListener('click', () => {
                const aboutSection = document.getElementById('about');
                if (aboutSection) {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(window, {
                            duration: 1,
                            scrollTo: aboutSection,
                            ease: 'power2.inOut'
                        });
                    } else {
                        aboutSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        }
    }
}

// ==========================================
// Form Handling
// ==========================================

class FormManager {
    static init() {
        const form = document.querySelector('.form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                FormManager.handleSubmit(form);
            });
        }
    }

    static handleSubmit(form) {
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        
        button.textContent = 'Sent! ✨';
        button.disabled = true;
        
        // Simulate sending
        setTimeout(() => {
            form.reset();
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    }
}

// ==========================================
// Page Manager
// ==========================================

class PageManager {
    static init() {
        // Initialize managers
        this.languageManager = new LanguageManager();
        this.themeManager = new ThemeManager();
        
        // Setup animations
        AnimationManager.init();
        NavigationManager.init();
        FormManager.init();

        this.setupPageLoadAnimation();
        this.addMouseGlow();
    }

    static setupPageLoadAnimation() {
        window.addEventListener('load', () => {
            console.log('✨ Honggu Chen\'s Portfolio loaded successfully!');
        });
    }

    static addMouseGlow() {
        const glowElements = document.querySelectorAll('.interest-card, .achievement-card, .contact-card');
        
        glowElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                element.style.setProperty('--mouse-x', `${x}px`);
                element.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }
}

// ==========================================
// Keyboard Shortcuts
// ==========================================

document.addEventListener('keydown', (e) => {
    // Alt + T: Toggle Theme
    if (e.altKey && e.key === 't') {
        document.getElementById('themeToggle')?.click();
    }
});

// ==========================================
// Intersection Observer for Animations
// ==========================================

if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.interest-card, .achievement-card, .timeline-item, .contact-card').forEach(el => {
        el.style.opacity = '0.8';
        observer.observe(el);
    });
}

// ==========================================
// Initialize on DOM Ready
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    PageManager.init();
});

// ==========================================
// Accessibility Enhancements
// ==========================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    *:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }
    
    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
    }
`;
document.head.appendChild(styleSheet);
