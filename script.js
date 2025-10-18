// ========================================
// Sistema de Gestão Integrado v3.0
// JavaScript Professional Website
// ========================================

// Smooth Scroll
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

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Animate on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.feature-card, .module-card, .new-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate stats when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.hero-stats strong');
            stats.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('+')) {
                    const num = parseInt(text.replace('+', ''));
                    animateCounter(stat, num);
                    stat.textContent = num + '+';
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Copy to Clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copiado para área de transferência!');
    });
}

// Add copy buttons to code blocks
document.querySelectorAll('code').forEach(code => {
    code.style.position = 'relative';
    code.style.cursor = 'pointer';
    code.addEventListener('click', () => {
        copyToClipboard(code.textContent);
    });
});

// Parallax Effect on Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / 600;
    }
});

// Modal for Screenshots (if needed)
function createModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <img src="${imageSrc}" alt="Screenshot">
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.querySelector('.modal-backdrop').addEventListener('click', () => {
        modal.remove();
    });
}

// Form Validation (if contact form exists)
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        alert('Mensagem enviada com sucesso!');
        form.reset();
    });
});

// Loading Animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Console Easter Egg
console.log('%c🎉 Sistema de Gestão Integrado v3.0', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
console.log('%cDesenvolvido com 💙 em Python', 'font-size: 14px; color: #64748b;');
console.log('%cGitHub: [seu-repo-aqui]', 'font-size: 12px; color: #8b5cf6;');

// Download Tracking
document.querySelectorAll('a[href*="download"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Download iniciado');
        // Analytics tracking here
    });
});

// Prevent right-click on images (optional)
// document.querySelectorAll('img').forEach(img => {
//     img.addEventListener('contextmenu', (e) => {
//         e.preventDefault();
//     });
// });

// Add loading state to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#download') {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparando...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-download"></i> Download Grátis';
            }, 2000);
        }
    });
});

// Tooltip functionality
const createTooltip = (element, text) => {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    document.body.appendChild(tooltip);
    
    element.addEventListener('mouseenter', (e) => {
        tooltip.style.display = 'block';
        tooltip.style.left = e.pageX + 10 + 'px';
        tooltip.style.top = e.pageY + 10 + 'px';
    });
    
    element.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
    });
    
    element.addEventListener('mousemove', (e) => {
        tooltip.style.left = e.pageX + 10 + 'px';
        tooltip.style.top = e.pageY + 10 + 'px';
    });
};

// Initialize tooltips
document.querySelectorAll('[data-tooltip]').forEach(el => {
    createTooltip(el, el.getAttribute('data-tooltip'));
});

// Dark mode toggle (optional)
const darkModeToggle = document.querySelector('#darkModeToggle');
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
    // Load saved preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
}

// Performance: Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for older browsers
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Announcement Bar (optional)
function createAnnouncementBar(message, link) {
    const bar = document.createElement('div');
    bar.className = 'announcement-bar';
    bar.innerHTML = `
        <div class="container">
            <span>${message}</span>
            <a href="${link}" class="btn-small">Saiba Mais</a>
            <button class="close-announcement">&times;</button>
        </div>
    `;
    
    document.body.insertBefore(bar, document.body.firstChild);
    
    bar.querySelector('.close-announcement').addEventListener('click', () => {
        bar.remove();
        localStorage.setItem('announcementClosed', 'true');
    });
}

// Show announcement if not closed
if (localStorage.getItem('announcementClosed') !== 'true') {
    // createAnnouncementBar('🎉 Versão 3.0 lançada! Dashboard + WhatsApp grátis!', '#novidades');
}

// Analytics (Google Analytics placeholder)
// window.dataLayer = window.dataLayer || [];
// function gtag(){dataLayer.push(arguments);}
// gtag('js', new Date());
// gtag('config', 'GA_TRACKING_ID');

console.log('✅ Site carregado com sucesso!');
