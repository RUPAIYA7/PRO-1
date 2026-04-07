// ===================================
// Preloader
// ===================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 1000);
});

// ===================================
// Header Scroll Effect
// ===================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// Mobile Navigation
// ===================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-links a.active')?.classList.remove('active');
            navLink?.classList.add('active');
        }
    });
});

// ===================================
// Smooth Scrolling
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Animated Counter
// ===================================
const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
};

// Intersection Observer for counter
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    counterObserver.observe(stat);
});

// ===================================
// Testimonials Slider
// ===================================
const track = document.getElementById('testimonialsTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
let currentIndex = 0;
let autoplayInterval;

function createDots() {
    if (!dotsContainer || cards.length === 0) return;

    const numDots = Math.ceil(cards.length / getSlidesPerView());
    dotsContainer.innerHTML = '';

    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
}

function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function updateSlider() {
    const slidesPerView = getSlidesPerView();
    const cardWidth = cards[0].offsetWidth + 30; // Including gap
    const maxIndex = Math.max(0, cards.length - slidesPerView);

    currentIndex = Math.min(currentIndex, maxIndex);
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    // Update dots
    if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
}

function goToSlide(index) {
    currentIndex = index;
    updateSlider();
}

function nextSlide() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, cards.length - slidesPerView);
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    updateSlider();
}

function prevSlide() {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, cards.length - slidesPerView);
    currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    updateSlider();
}

function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

// Slider event listeners
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        stopAutoplay();
        prevSlide();
        startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
        stopAutoplay();
        nextSlide();
        startAutoplay();
    });
}

// Initialize slider
if (track) {
    createDots();
    startAutoplay();

    // Recreate dots on resize
    window.addEventListener('resize', () => {
        createDots();
        updateSlider();
    });
}

// ===================================
// Appointment Form Handler
// ===================================
const appointmentForm = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');

if (appointmentForm) {
    appointmentForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(appointmentForm);
        const data = Object.fromEntries(formData.entries());

        // Validate form
        if (!data.name || !data.phone || !data.date || !data.service) {
            alert('Please fill in all required fields');
            return;
        }

        // Simulate form submission
        const submitBtn = appointmentForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // Show success message
            formSuccess.classList.add('show');

            // Reset form
            appointmentForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Create WhatsApp message
            const message = `Hello Dr. Talukdar's Dental Care!%0A%0A*New Appointment Request*%0A%0AName: ${encodeURIComponent(data.name)}%0APhone: ${encodeURIComponent(data.phone)}%0A${data.email ? `Email: ${encodeURIComponent(data.email)}%0A` : ''}Preferred Date: ${encodeURIComponent(data.date)}%0AService: ${encodeURIComponent(data.service)}%0A${data.message ? `Message: ${encodeURIComponent(data.message)}` : ''}%0A%0APlease confirm my appointment.`;

            // Update WhatsApp float button with pre-filled message
            const whatsappBtn = document.querySelector('.whatsapp-float');
            if (whatsappBtn) {
                whatsappBtn.href = `https://wa.me/919990777179?text=${message}`;
            }

            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        }, 1500);
    });

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// ===================================
// Back to Top Button
// ===================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Scroll Animations (AOS-like)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            animateOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply animation styles to elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(el => {
    const animation = el.getAttribute('data-aos');
    const delay = el.getAttribute('data-aos-delay') || 0;

    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;

    animateOnScroll.observe(el);
});

// ===================================
// Phone Number Formatting
// ===================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = value.substring(0, 10);
        }
        e.target.value = value;
    });
}

// ===================================
// Particles Background (Simple)
// ===================================
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 10 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(37, 99, 235, ${Math.random() * 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `float ${Math.random() * 4 + 4}s ease-in-out infinite`;
        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 8000);
    };

    // Create initial particles
    for (let i = 0; i < 15; i++) {
        setTimeout(createParticle, i * 300);
    }

    // Continuously create particles
    setInterval(createParticle, 2000);
}

// ===================================
// Service Card Hover Effect
// ===================================
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===================================
// Form Input Animations
// ===================================
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ===================================
// Click Call Tracking (Optional Analytics)
// ===================================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Phone call initiated:', link.getAttribute('href'));
        // Add your analytics tracking here if needed
    });
});

// ===================================
// Page Load Animation
// ===================================
window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

// ===================================
// Log Analytics Events (Demo)
// ===================================
const logEvent = (eventName, data = {}) => {
    console.log('📊 Event:', eventName, data);
    // In production, send to your analytics service
    // e.g., Google Analytics, Facebook Pixel, etc.
};

// Track appointment form view
const formVisible = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            logEvent('appointment_form_viewed');
            formVisible.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

if (appointmentForm) {
    formVisible.observe(appointmentForm);
}

// Track form submission
if (appointmentForm) {
    appointmentForm.addEventListener('submit', () => {
        logEvent('appointment_form_submitted', {
            service: document.getElementById('service').value
        });
    });
}

// Track CTA clicks
document.querySelectorAll('.hero-cta .btn, .appointment-info .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        logEvent('cta_clicked', {
            text: btn.textContent.trim()
        });
    });
});

console.log('🦷 Dr. Talukdar\'s Dental Care website loaded successfully!');
