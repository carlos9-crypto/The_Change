/* ========================================
   ⚡ the_Change - JavaScript (FINAL v2)
   ======================================== */

// 🌙 Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (themeToggle) {
        themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// 📝 TYPING EFFECT
const tagline = document.querySelector('.typing-effect');
if (tagline) {
    const text = tagline.getAttribute('data-text');
    let index = 0;
    
    function type() {
        if (index < text.length) {
            tagline.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 1000);
}

// 📊 Content Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const contentCards = document.querySelectorAll('.content-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        contentCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 🎠 CARRUSEL HORIZONTAL
const contentGrid = document.getElementById('contentGrid');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');

if (contentGrid && carouselPrev && carouselNext) {
    let scrollPosition = 0;
    let autoScroll;
    const cardWidth = 370; // 350px + 20px gap
    
    function startAutoScroll() {
        autoScroll = setInterval(() => {
            const maxScroll = contentGrid.scrollWidth - contentGrid.parentElement.clientWidth;
            if (scrollPosition >= maxScroll) {
                scrollPosition = 0;
            } else {
                scrollPosition += cardWidth;
            }
            contentGrid.style.transform = `translateX(-${scrollPosition}px)`;
        }, 3000);
    }
    
    function stopAutoScroll() {
        clearInterval(autoScroll);
    }
    
    carouselNext.addEventListener('click', () => {
        stopAutoScroll();
        const maxScroll = contentGrid.scrollWidth - contentGrid.parentElement.clientWidth;
        scrollPosition = Math.min(scrollPosition + cardWidth, maxScroll);
        contentGrid.style.transform = `translateX(-${scrollPosition}px)`;
        startAutoScroll();
    });
    
    carouselPrev.addEventListener('click', () => {
        stopAutoScroll();
        scrollPosition = Math.max(scrollPosition - cardWidth, 0);
        contentGrid.style.transform = `translateX(-${scrollPosition}px)`;
        startAutoScroll();
    });
    
    contentGrid.parentElement.addEventListener('mouseenter', stopAutoScroll);
    contentGrid.parentElement.addEventListener('mouseleave', startAutoScroll);
    
    startAutoScroll();
}

// 📈 Animated Counter
function animateCounter(element, target, duration = 2000) {
    if (!element) return;
    
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

document.addEventListener('DOMContentLoaded', () => {
    const projectCount = document.getElementById('projectCount');
    const decisionCount = document.getElementById('decisionCount');
    const learningCount = document.getElementById('learningCount');
    
    if (projectCount) animateCounter(projectCount, 12, 1500);
    if (decisionCount) animateCounter(decisionCount, 8, 1500);
    if (learningCount) animateCounter(learningCount, 365, 1500);
});

// 📜 Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// 🎯 Active Nav Link on Scroll
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('.nav-link, .navbar-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

// 🎴 CARD TILT EFFECT 3D
const tiltCards = document.querySelectorAll('.card-tilt');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// 💥 Click Effect en Todos los Botones
const allButtons = document.querySelectorAll('.btn, .filter-btn, .nav-link, .card-link, .contact-card');

allButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const effect = this.querySelector('.btn-click-effect') || this.querySelector('.nav-click-effect');
        
        if (effect) {
            effect.style.width = '0';
            effect.style.height = '0';
            
            setTimeout(() => {
                effect.style.width = '300px';
                effect.style.height = '300px';
            }, 10);
            
            setTimeout(() => {
                effect.style.width = '0';
                effect.style.height = '0';
            }, 600);
        }
    });
});

// ⌨️ Keyboard Support
document.addEventListener('keydown', (e) => {
    if (e.key === 't' || e.key === 'T') {
        themeToggle?.click();
    }
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

console.log('🚀 the_Change loaded successfully!');
console.log('💡 Tips: "T" = Tema, "H" = Home');