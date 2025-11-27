// ============================================
// INTERACTIVE ANIMATIONS & EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initInteractiveElements();
    initParticleEffect();
});

// ============================================
// NAVIGATION HIGHLIGHTING
// ============================================

function initNavigation() {
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('section');

    window.addEventListener('scroll', function() {
        var current = '';
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--primary)';
            } else {
                link.style.color = 'var(--text-primary)';
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe skill categories
    document.querySelectorAll('.skill-category').forEach(function(el) {
        observer.observe(el);
    });

    // Observe contact cards
    document.querySelectorAll('.contact-card').forEach(function(el) {
        observer.observe(el);
    });

    // Observe pipeline stages
    document.querySelectorAll('.pipeline-stage').forEach(function(el) {
        observer.observe(el);
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================

function initContactForm() {
    var form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var name = form.querySelector('input[type="text"]').value;
            var email = form.querySelector('input[type="email"]').value;
            var message = form.querySelector('textarea').value;

            // Create email subject and body
            var subject = 'New Portfolio Message from ' + name;
            var body = 'Name: ' + name + '%0DEmail: ' + email + '%0D%0DMessage:%0D' + message;
            
            // Open email client
            window.location.href = 'mailto:yashvantsolanki25@gmail.com?subject=' + subject + '&body=' + body;

            // Show success message
            showNotification('Message prepared! Your email client will open.');
            form.reset();
        });
    }
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message) {
    var notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: linear-gradient(135deg, #00d9ff 0%, #8b5cf6 100%); color: #0a0e27; padding: 1rem 2rem; border-radius: 8px; font-weight: 600; z-index: 2000; animation: slideInDown 0.5s ease-out; box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function() {
        notification.style.animation = 'slideOutUp 0.5s ease-out forwards';
        setTimeout(function() { 
            notification.remove(); 
        }, 500);
    }, 3000);
}

// ============================================
// INTERACTIVE ELEMENTS
// ============================================

function initInteractiveElements() {
    // Stage boxes click animation
    document.querySelectorAll('.stage-box').forEach(function(box) {
        box.addEventListener('click', function() {
            this.style.animation = 'pulse 0.6s ease-out';
            setTimeout(function() {
                box.style.animation = '';
            }, 600);
        });
    });

    // Skill bar animation on hover
    document.querySelectorAll('.skill-category').forEach(function(category) {
        category.addEventListener('mouseenter', function() {
            this.querySelectorAll('.skill-progress').forEach(function(progress) {
                progress.style.boxShadow = '0 0 20px rgba(0, 217, 255, 0.5)';
            });
        });

        category.addEventListener('mouseleave', function() {
            this.querySelectorAll('.skill-progress').forEach(function(progress) {
                progress.style.boxShadow = 'none';
            });
        });
    });

    // Button ripple effect
    document.querySelectorAll('.btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            var ripple = document.createElement('span');
            var rect = this.getBoundingClientRect();
            var size = Math.max(rect.width, rect.height);
            var x = e.clientX - rect.left - size / 2;
            var y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = 'position: absolute; width: ' + size + 'px; height: ' + size + 'px; background: rgba(255, 255, 255, 0.5); border-radius: 50%; left: ' + x + 'px; top: ' + y + 'px; pointer-events: none; animation: ripple 0.6s ease-out;';

            // Add CSS animation if not exists
            if (!document.querySelector('style[data-ripple]')) {
                var style = document.createElement('style');
                style.setAttribute('data-ripple', '');
                style.textContent = '@keyframes ripple { to { transform: scale(4); opacity: 0; } }';
                document.head.appendChild(style);
            }

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(function() { ripple.remove(); }, 600);
        });
    });
}

// ============================================
// PARTICLE EFFECT
// ============================================

function initParticleEffect() {
    // Add mouse tracking particles effect
    document.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.98) {
            createParticle(e.clientX, e.clientY);
        }
    });
}

function createParticle(x, y) {
    var particle = document.createElement('div');
    var size = Math.random() * 5 + 2;
    var duration = Math.random() * 1000 + 800;
    var offsetX = Math.random() * 100 - 50;
    var offsetY = Math.random() * 200 + 100;

    particle.style.cssText = 'position: fixed; left: ' + x + 'px; top: ' + y + 'px; width: ' + size + 'px; height: ' + size + 'px; background: linear-gradient(135deg, #00d9ff 0%, #8b5cf6 100%); border-radius: 50%; pointer-events: none; z-index: 999; opacity: 1; animation: floatParticle ' + duration + 'ms ease-out forwards;';

    // Add particle animation if not exists
    if (!document.querySelector('style[data-particles]')) {
        var style = document.createElement('style');
        style.setAttribute('data-particles', '');
        style.textContent = '@keyframes floatParticle { to { transform: translate(' + offsetX + 'px, -' + offsetY + 'px); opacity: 0; } }';
        document.head.appendChild(style);
    }

    document.body.appendChild(particle);
    setTimeout(function() { particle.remove(); }, duration);
}

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            var target = document.querySelector(href);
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
// ANIMATED COUNTER
// ============================================

function animateCounter(element, target, duration) {
    if (!duration) duration = 2000;
    var start = 0;
    var increment = target / (duration / 16);
    var current = start;

    var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// DYNAMIC SHADOW ON SCROLL
// ============================================

window.addEventListener('scroll', function() {
    var navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 217, 255, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ============================================
// PARALLAX EFFECT FOR HERO SECTION
// ============================================

var heroSection = document.querySelector('.hero');
window.addEventListener('scroll', function() {
    if (heroSection) {
        var scrollPosition = window.scrollY;
        heroSection.style.backgroundPosition = '0 ' + (scrollPosition * 0.5) + 'px';
    }
});

// ============================================
// ADD CLICK ANIMATIONS TO CONTACT CARDS
// ============================================

document.querySelectorAll('.contact-card').forEach(function(card) {
    card.addEventListener('click', function() {
        var link = this.querySelector('.contact-link');
        if (link) {
            this.style.animation = 'bounce 0.6s ease-out';
            setTimeout(function() {
                card.style.animation = '';
            }, 600);
        }
    });
});

// Add bounce animation if not exists
if (!document.querySelector('style[data-bounce]')) {
    var style = document.createElement('style');
    style.setAttribute('data-bounce', '');
    style.textContent = '@keyframes bounce { 0%, 100% { transform: translateY(0); } 25% { transform: translateY(-10px); } 50% { transform: translateY(0); } 75% { transform: translateY(-5px); } }';
    document.head.appendChild(style);
}

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    var imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(function(img) {
        imageObserver.observe(img);
    });
}

// ============================================
// CONSOLE EASTER EGG
// ============================================

console.log('%c🚀 Welcome to Yashvant Solanki Portfolio', 'font-size: 20px; color: #00d9ff; font-weight: bold;');
console.log('%cDevOps | Security | Cloud Infrastructure', 'font-size: 14px; color: #8b5cf6;');
console.log('%cEmail: yashvantsolanki25@gmail.com | Phone: +91 9870097938', 'font-size: 12px; color: #ec4899;');
console.log('%cLet\'s build amazing things together! 💪', 'font-size: 14px; color: #00d9ff; font-style: italic;');
