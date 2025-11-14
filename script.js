function initCookieBanner() {
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        const cookieConsent = localStorage.getItem('cookieConsent');
        if (!cookieConsent) {
            const banner = document.getElementById('cookie-banner');
            if (banner) {
                banner.style.display = 'block';
            }
        }
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookiePreferences', JSON.stringify({
        essential: true,
        analytics: true,
        preferences: true
    }));
    hideCookieBanner();
}

function rejectCookies() {
    localStorage.setItem('cookieConsent', 'rejected');
    localStorage.setItem('cookiePreferences', JSON.stringify({
        essential: true,
        analytics: false,
        preferences: false
    }));
    hideCookieBanner();
}

function showCookieSettings() {
    alert('Cookie Settings:\n\nEssential cookies are required for the website to function.\nYou can manage your preferences by clearing your browser cookies and revisiting this page.');
}

function hideCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.display = 'none';
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const featureCards = document.querySelectorAll('[data-animate]');
    featureCards.forEach(card => {
        observer.observe(card);
    });
}

let loaderTimeout;

function showPageLoader() {
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.classList.add('active');
    }
}

function hidePageLoader() {
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.classList.remove('active');
    }
    if (loaderTimeout) {
        clearTimeout(loaderTimeout);
    }
}

function initPageLoader() {
    const transitionStart = sessionStorage.getItem('pageTransitionStart');
    
    if (transitionStart) {
        const elapsed = Date.now() - parseInt(transitionStart);
        const remaining = Math.max(0, 1000 - elapsed);
        
        showPageLoader();
        
        setTimeout(() => {
            hidePageLoader();
            sessionStorage.removeItem('pageTransitionStart');
        }, remaining);
    } else {
        showPageLoader();
        
        if (document.readyState === 'complete') {
            setTimeout(hidePageLoader, 1000);
        } else {
            window.addEventListener('load', () => {
                setTimeout(hidePageLoader, 1000);
            });
        }
        
        loaderTimeout = setTimeout(() => {
            hidePageLoader();
        }, 1000);
    }
}

function initPageTransitions() {
    const allLinks = document.querySelectorAll('a');
    
    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || 
            href.startsWith('mailto:') || href.startsWith('tel:') || link.hasAttribute('target')) {
            return;
        }
        
        const isInternal = !href.includes('://') && 
                          (href.includes('museum') || href.includes('about') || 
                           href.includes('contact') || href.includes('history') || 
                           href.includes('index') || href === '/' || href === 'index.html' || 
                           href.startsWith('./') || (href.endsWith('.html') && !href.startsWith('http')));
        
        if (isInternal) {
            link.addEventListener('click', function(e) {
                showPageLoader();
                sessionStorage.setItem('pageTransitionStart', Date.now().toString());
            });
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            if (!formData.name || !formData.email || !formData.message) {
                alert('Please fill in all required fields.');
                return;
            }

            alert('Thank you for your message! We will get back to you soon.\n\nNote: This is a demo. In a production environment, this would send an email.');
            
            form.reset();
        });
    }
}

function initNavbarScroll() {
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
            } else {
                navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
            }
            
            lastScroll = currentScroll;
        });
    }
}

function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
        });
    } else {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
}

function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            link.classList.remove('active');
            
            if (currentPath.includes(href) || 
                (currentPath === '/' && href === 'index.html') ||
                (currentPath.endsWith('/') && href === 'index.html')) {
                link.classList.add('active');
            }
        }
    });
}

function initMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth <= 768 && navMenu) {
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initCookieBanner();
    initScrollAnimations();
    initPageLoader();
    initPageTransitions();
    initSmoothScroll();
    initContactForm();
    initNavbarScroll();
    initLazyLoading();
    initMobileMenu();
    setActiveNavLink();
});

window.addEventListener('resize', function() {
    initMobileMenu();
});

window.acceptCookies = acceptCookies;
window.rejectCookies = rejectCookies;
window.showCookieSettings = showCookieSettings;
