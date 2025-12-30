// CreatorFlow - Main JavaScript Functionality

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initTypewriter();
    initP5Background();
    initScrollAnimations();
    initMobileMenu();
    initRevenueChart();
    initCardHoverEffects();
    initSmoothScrolling();
});

// Typewriter Effect for Hero Text
function initTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Turn your creative passion into a profitable business',
            'Automate your creator business with AI',
            'Scale your content empire intelligently'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        startDelay: 500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// P5.js Background Animation
function initP5Background() {
    new p5((sketch) => {
        let particles = [];
        let numParticles = 50;
        
        sketch.setup = function() {
            let canvas = sketch.createCanvas(sketch.windowWidth, sketch.windowHeight);
            canvas.parent('p5-background');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: sketch.random(sketch.width),
                    y: sketch.random(sketch.height),
                    vx: sketch.random(-0.5, 0.5),
                    vy: sketch.random(-0.5, 0.5),
                    size: sketch.random(2, 6),
                    opacity: sketch.random(0.1, 0.3)
                });
            }
        };
        
        sketch.draw = function() {
            sketch.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = sketch.width;
                if (particle.x > sketch.width) particle.x = 0;
                if (particle.y < 0) particle.y = sketch.height;
                if (particle.y > sketch.height) particle.y = 0;
                
                // Draw particle
                sketch.fill(102, 126, 234, particle.opacity * 255);
                sketch.noStroke();
                sketch.ellipse(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = sketch.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        let alpha = sketch.map(dist, 0, 100, 0.1, 0);
                        sketch.stroke(102, 126, 234, alpha * 255);
                        sketch.strokeWeight(1);
                        sketch.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        sketch.windowResized = function() {
            sketch.resizeCanvas(sketch.windowWidth, sketch.windowHeight);
        };
    });
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll('.card-hover, section > div > div');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle mobile menu (implement as needed)
            console.log('Mobile menu clicked');
        });
    }
}

// Revenue Chart using ECharts
function initRevenueChart() {
    const chartElement = document.getElementById('revenue-chart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: ${c} ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            bottom: '0%',
            textStyle: {
                color: '#718096'
            }
        },
        series: [
            {
                name: 'Revenue Sources',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '45%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 8,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '18',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { 
                        value: 4500, 
                        name: 'Brand Deals',
                        itemStyle: { color: '#667eea' }
                    },
                    { 
                        value: 3200, 
                        name: 'Ad Revenue',
                        itemStyle: { color: '#38b2ac' }
                    },
                    { 
                        value: 2800, 
                        name: 'Affiliate Marketing',
                        itemStyle: { color: '#f6ad55' }
                    },
                    { 
                        value: 1950, 
                        name: 'Digital Products',
                        itemStyle: { color: '#a0aec0' }
                    }
                ]
            }
        ]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

// Card hover effects
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                rotateY: 2,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Button click handlers
document.addEventListener('click', function(e) {
    // Handle CTA buttons
    if (e.target.textContent.includes('Start Free Trial')) {
        e.preventDefault();
        showComingSoonModal('Free Trial');
    }
    
    if (e.target.textContent.includes('Watch Demo')) {
        e.preventDefault();
        window.location.href = 'demo.html';
    }
    
    if (e.target.textContent.includes('Schedule Demo')) {
        e.preventDefault();
        showComingSoonModal('Demo Scheduling');
    }
    
    if (e.target.textContent.includes('Try Interactive Demo')) {
        e.preventDefault();
        window.location.href = 'demo.html';
    }
});

// Coming soon modal
function showComingSoonModal(feature) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-2xl max-w-md mx-4 text-center">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            </div>
            <h3 class="text-2xl font-bold mb-4">${feature} Coming Soon!</h3>
            <p class="text-gray-600 mb-6">We're putting the finishing touches on this feature. Join our waitlist to be notified when it's ready.</p>
            <div class="space-y-3">
                <input type="email" placeholder="Enter your email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <button class="w-full bg-gradient-to-r from-purple-gradient-from to-purple-gradient-to text-white py-3 rounded-lg font-semibold">
                    Join Waitlist
                </button>
                <button class="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold" onclick="this.closest('.fixed').remove()">
                    Close
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal in
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [0.8, 1],
        duration: 300,
        easing: 'easeOutBack'
    });
}

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
        nav.style.backdropFilter = 'blur(20px)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.1)';
        nav.style.backdropFilter = 'blur(10px)';
    }
});

// Performance optimization: Debounce scroll events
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Handle scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Add loading states for interactive elements
function addLoadingStates() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Start Free Trial') || 
                this.textContent.includes('Join Waitlist')) {
                this.style.opacity = '0.7';
                this.textContent = 'Loading...';
                
                setTimeout(() => {
                    this.style.opacity = '1';
                    this.textContent = this.textContent === 'Loading...' ? 'Start Free Trial' : 'Join Waitlist';
                }, 1000);
            }
        });
    });
}

// Initialize loading states
addLoadingStates();

// Add intersection observer for statistics counter animation
function initCounterAnimations() {
    const counters = document.querySelectorAll('.gradient-text');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/[^\d]/g, ''));
                
                if (number) {
                    animateCounter(entry.target, 0, number, text);
                }
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, start, end, originalText) {
    const duration = 2000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        
        // Preserve original formatting (B, M, %, etc.)
        element.textContent = originalText.replace(/\d+/, current);
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Initialize counter animations
initCounterAnimations();

// Add hover effects to navigation links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: 1.05,
            duration: 200,
            easing: 'easeOutQuad'
        });
    });
    
    link.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: 1,
            duration: 200,
            easing: 'easeOutQuad'
        });
    });
});

// Add parallax effect to floating elements
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.animate-float');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Initialize tooltips for complex features
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'absolute bg-gray-900 text-white px-3 py-2 rounded-lg text-sm z-50';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.bottom = '100%';
            tooltip.style.left = '50%';
            tooltip.style.transform = 'translateX(-50%)';
            tooltip.style.marginBottom = '8px';
            
            this.style.position = 'relative';
            this.appendChild(tooltip);
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.absolute');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Initialize tooltips when DOM is ready
document.addEventListener('DOMContentLoaded', initTooltips);

console.log('CreatorFlow initialized successfully! 🚀');