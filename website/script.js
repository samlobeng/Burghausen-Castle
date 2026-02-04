// ============================================
// BURGHAUSEN CASTLE WEBSITE JAVASCRIPT
// Digital Marketing Campaign - Student Project
// ============================================

// ============================================
// VIDEO MODAL FUNCTIONS
// ============================================

function openVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Play video when modal opens
        const video = document.getElementById('modalVideo');
        if (video) {
            video.play().catch(e => console.log('Autoplay prevented:', e));
        }
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Pause video when modal closes
        const video = document.getElementById('modalVideo');
        if (video) {
            video.pause();
        }
    }
}

// Close modal when clicking on overlay
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('video-modal-overlay')) {
        closeVideoModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeVideoModal();
    }
});

// ============================================
// DOM CONTENT LOADED
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Open video modal after a short delay (1 second) on homepage only
    if (window.location.pathname.endsWith('index.html') || 
        window.location.pathname.endsWith('/') ||
        window.location.pathname === '/') {
        setTimeout(function() {
            openVideoModal();
        }, 1000);
    }
    
    // ============================================
    // 1. MOBILE NAVIGATION
    // ============================================
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navMenu && !event.target.closest('.navbar')) {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    });
    
    // ============================================
    // 2. SMOOTH SCROLLING
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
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
    
    // ============================================
    // 3. SCROLL ANIMATIONS
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animateElements = document.querySelectorAll('.stat-card, .event-card, .testimonial-card, .pricing-card, .timeline-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // ============================================
    // 4. EVENT FILTERS
    // ============================================
    
    const eventFilters = document.querySelectorAll('.filter-btn');
    const eventItems = document.querySelectorAll('.event-item');
    
    eventFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active state
            eventFilters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter events
            eventItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.style.display = 'grid';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // ============================================
    // 5. GALLERY FILTERS
    // ============================================
    
    const galleryFilters = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active state
            galleryFilters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // ============================================
    // 6. FORM VALIDATION
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.firstName || !data.lastName || !data.email || !data.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (!data.privacy) {
                alert('Please agree to the privacy policy.');
                return;
            }
            
            // Simulate form submission
            console.log('Form Data:', data);
            
            // Show success message
            alert('Thank you for your message! We will get back to you within 24 hours.');
            
            // Reset form
            this.reset();
            
            // In a real implementation, you would send this data to a server
            // using fetch() or XMLHttpRequest
        });
    }
    
    // ============================================
    // 7. NEWSLETTER FORMS
    // ============================================
    
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email && validateEmail(email)) {
                alert(`Thank you for subscribing! We've sent a confirmation to ${email}`);
                this.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        });
    });
    
    // ============================================
    // 8. NAVBAR BACKGROUND ON SCROLL
    // ============================================
    
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(26, 26, 26, 1)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'linear-gradient(to bottom, rgba(26, 26, 26, 0.95), rgba(26, 26, 26, 0.9))';
        }
    });
    
    // ============================================
    // 9. SCROLL-TO-TOP BUTTON
    // ============================================
    
    // Create scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--primary-color, #8B4513);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide scroll-to-top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ============================================
    // 10. STATS COUNTER ANIMATION
    // ============================================
    
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const text = element.textContent;
        const hasNumber = text.match(/\d+/);
        
        if (hasNumber) {
            const number = parseInt(hasNumber[0]);
            const duration = 2000; // 2 seconds
            const increment = number / (duration / 16); // 60 FPS
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    element.textContent = text;
                    clearInterval(timer);
                } else {
                    element.textContent = text.replace(/\d+/, Math.floor(current));
                }
            }, 16);
        }
    };
    
    // Observe stat numbers
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target);
                entry.target.dataset.animated = 'true';
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));
    
    // ============================================
    // 11. IMAGE LAZY LOADING
    // ============================================
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ============================================
    // 12. HELPER FUNCTIONS
    // ============================================
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ============================================
    // 13. COOKIE CONSENT (Optional)
    // ============================================
    
    // Check if user has accepted cookies
    if (!localStorage.getItem('cookiesAccepted')) {
        const cookieBanner = document.createElement('div');
        cookieBanner.innerHTML = `
            <div style="
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                background: rgba(26, 26, 26, 0.95);
                color: white;
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                z-index: 10000;
                flex-wrap: wrap;
                gap: 20px;
            ">
                <p style="margin: 0; flex: 1; min-width: 300px;">
                    🍪 This website uses cookies to enhance your experience. 
                    This is a non-commercial student project.
                </p>
                <button id="acceptCookies" style="
                    background: #DAA520;
                    color: white;
                    border: none;
                    padding: 10px 30px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-weight: 600;
                ">
                    Accept
                </button>
            </div>
        `;
        
        document.body.appendChild(cookieBanner);
        
        document.getElementById('acceptCookies').addEventListener('click', function() {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.remove();
        });
    }
    
    // ============================================
    // 14. PRINT FUNCTION
    // ============================================
    
    window.printPage = function() {
        window.print();
    };
    
    // ============================================
    // 15. SHARE FUNCTIONALITY
    // ============================================
    
    window.sharePage = function(platform) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        
        const shareUrls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
            twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
            whatsapp: `https://wa.me/?text=${title} ${url}`
        };
        
        if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        }
    };
    
    console.log('🏰 Burghausen Castle website loaded successfully!');
    console.log('📚 Student Project - Digital & Services Marketing');
    console.log('⚠️ Non-commercial educational use only');
});

// ============================================
// 16. ADDITIONAL INTERACTIVE FEATURES
// ============================================

// Virtual Tour Controls (placeholder functionality)
window.startVirtualTour = function() {
    alert('🎥 Virtual Tour feature!\n\nIn the full implementation, this would launch:\n- 360° interactive panoramas\n- Google Street View integration\n- Or embedded video tour\n\nFor the prototype, you can use free tools like:\n- Google Tour Creator\n- ThingLink\n- Or simple video hosting on YouTube');
};

// Booking functionality (placeholder)
window.bookTicket = function() {
    alert('🎫 Ticket Booking!\n\nThis would connect to a booking system.\n\nFor the student project, you could:\n- Integrate with a free booking form (Google Forms)\n- Show a Calendly-style scheduling interface\n- Or link to an external ticketing platform');
};

// Download functionality
window.downloadWallpaper = function(type) {
    alert(`📥 Download ${type} wallpaper pack!\n\nIn production, this would download a ZIP file with high-resolution images.\n\nFor the prototype: Link to a Google Drive or Dropbox folder with sample images.`);
};
