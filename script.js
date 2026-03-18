// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
    cursorFollower.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
});

// Hover effect on links
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0)';
    }, 300);
});

// Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
const navClose = document.getElementById('navClose');

menuBtn.addEventListener('click', () => {
    navMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

navClose.addEventListener('click', () => {
    navMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Services Data
const services = [
    {
        icon: 'fa-magnifying-glass-chart',
        title: 'SEO',
        description: 'Boost your visibility with advanced search optimization strategies.',
        fullTitle: 'Search Engine Optimization'
    },
    {
        icon: 'fa-ad',
        title: 'PPC',
        description: 'Targeted pay-per-click campaigns that drive qualified traffic.',
        fullTitle: 'Pay-Per-Click Advertising'
    },
    {
        icon: 'fa-hashtag',
        title: 'Social',
        description: 'Engage audiences across all major social platforms.',
        fullTitle: 'Social Media Marketing'
    },
    {
        icon: 'fa-envelope',
        title: 'Email',
        description: 'Convert leads with personalized email marketing campaigns.',
        fullTitle: 'Email Marketing'
    },
    {
        icon: 'fa-pen-fancy',
        title: 'Content',
        description: 'Compelling content that tells your brand story.',
        fullTitle: 'Content Creation'
    },
    {
        icon: 'fa-chart-simple',
        title: 'Analytics',
        description: 'Data-driven insights to optimize your marketing ROI.',
        fullTitle: 'Analytics and Tracking'
    }
];

// Populate Services
const servicesGrid = document.getElementById('servicesGrid');
if (servicesGrid) {
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.setAttribute('data-aos', 'fade-up');
        card.innerHTML = `
            <div class="service-icon">
                <i class="fas ${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <a href="#" class="service-link">
                Learn More <i class="fas fa-arrow-right"></i>
            </a>
        `;
        servicesGrid.appendChild(card);
    });
}

// Expertise Items
const expertiseItems = [
    '🔍 Search Engine Optimization',
    '💰 Pay-Per-Click Advertising',
    '📱 Social Media Marketing',
    '📧 Email Marketing',
    '📊 Analytics and Tracking',
    '🎨 Content Creation',
    '💻 Digital Development',
    '💡 Innovation Lab',
    '🗣️ Communication Strategy'
];

// Populate Expertise
const expertiseGrid = document.getElementById('expertiseGrid');
if (expertiseGrid) {
    expertiseItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'expertise-item';
        div.setAttribute('data-aos', 'fade-up');
        div.innerHTML = `
            <div class="expertise-title">${item}</div>
            <a href="#" class="service-link">
                Learn More <i class="fas fa-arrow-right"></i>
            </a>
        `;
        expertiseGrid.appendChild(div);
    });
}

// Testimonials Data
const testimonials = [
    {
        text: "Positivus transformed our online presence completely. Their SEO strategies doubled our organic traffic in just 3 months.",
        author: "Sarah Johnson",
        role: "CEO, TechStart",
        initial: "SJ"
    },
    {
        text: "The team's creativity and dedication to our project was outstanding. They exceeded all our expectations.",
        author: "Michael Chen",
        role: "Marketing Director, GrowthCo",
        initial: "MC"
    },
    {
        text: "Best investment we've made for our business. The ROI from their PPC campaigns has been incredible.",
        author: "Emily Rodriguez",
        role: "Founder, Ecomm Solutions",
        initial: "ER"
    }
];

// Populate Testimonials
const testimonialsSlider = document.getElementById('testimonialsSlider');
if (testimonialsSlider) {
    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.setAttribute('data-aos', 'fade-up');
        card.innerHTML = `
            <div class="testimonial-content">"${testimonial.text}"</div>
            <div class="testimonial-author">
                <div class="author-avatar">${testimonial.initial}</div>
                <div class="author-info">
                    <h4>${testimonial.author}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
        `;
        testimonialsSlider.appendChild(card);
    });
}

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Animate stats on scroll
gsap.from('.stat-number', {
    scrollTrigger: {
        trigger: '.hero-stats',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    },
    textContent: 0,
    duration: 2,
    ease: 'power1.inOut',
    snap: { textContent: 1 },
    stagger: 0.3
});

// Parallax effect for hero circle
gsap.to('.hero-circle', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    scale: 1.5,
    opacity: 0
});

// Animate floating elements
gsap.to('.floating-card', {
    y: 'random(-20, 20)',
    x: 'random(-20, 20)',
    rotation: 'random(-15, 15)',
    duration: 'random(2, 4)',
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// Button Click Handlers
document.querySelectorAll('.btn-primary, .quote-btn, .pro-button, .btn-play').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = `${e.clientX - btn.offsetLeft}px`;
        ripple.style.top = `${e.clientY - btn.offsetTop}px`;
        btn.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Show notification
        showNotification('✨ Thanks for your interest! Our team will contact you soon.');
    });
});

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, var(--primary), var(--secondary));
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: var(--shadow-lg);
        z-index: 9999;
        animation: slideUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            transform: translate(-50%, 100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
    
    @keyframes slideDown {
        from {
            transform: translate(-50%, 0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, 100%);
            opacity: 0;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('✅ Message sent successfully! We\'ll respond within 24 hours.');
        contactForm.reset();
    });
}

// Play video button
document.getElementById('playVideo')?.addEventListener('click', () => {
    // You can integrate a video modal here
    showNotification('🎥 Video showreel coming soon!');
});

// Scroll to top button (optional)
const scrollTop = document.createElement('button');
scrollTop.className = 'scroll-top';
scrollTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTop.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    border: none;
    cursor: pointer;
    opacity: 0;
    transition: var(--transition);
    z-index: 999;
    box-shadow: var(--shadow-md);
`;

document.body.appendChild(scrollTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTop.style.opacity = '1';
    } else {
        scrollTop.style.opacity = '0';
    }
});

scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Console greeting
console.log('%c✨ Positivus - Creative Digital Agency', 'color: #4b6bfb; font-size: 16px; font-weight: bold');
console.log('%c🚀 Ready to impress your clients!', 'color: #ff6b4b; font-size: 14px');