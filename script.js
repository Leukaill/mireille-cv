// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== TYPING EFFECT =====
const typingText = document.querySelector('.typing-text');
const texts = [
    'Web Developer',
    'Graphic Designer',
    'Social Media Manager',
    'Creative Professional'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500; // Pause before next word
    }
    
    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect
setTimeout(typeEffect, 1000);

// ===== PORTFOLIO FILTER =====
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all') {
                item.classList.remove('hide');
                item.style.animation = 'fadeInUp 0.6s ease';
            } else {
                if (item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    item.classList.add('hide');
                }
            }
        });
    });
});

// ===== DESIGN MODAL =====
const designModal = document.getElementById('designModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');
const viewDesignBtns = document.querySelectorAll('.view-design-btn');

// Design project data
const designProjects = {
    brand: {
        title: 'Brand Identity Design',
        description: 'A comprehensive brand identity package featuring modern aesthetics and cohesive visual elements.',
        colors: ['#FFB6D9', '#D5AAFF', '#B4E7CE', '#FFD4B2', '#C4E4FF'],
        features: [
            'Logo Design & Variations',
            'Color Palette & Typography',
            'Brand Guidelines',
            'Business Card Design',
            'Social Media Templates'
        ]
    },
    social: {
        title: 'Social Media Graphics',
        description: 'Eye-catching social media designs that capture attention and drive engagement.',
        colors: ['#FF6B9D', '#C77DFF', '#4ECDC4', '#FFE66D', '#95E1D3'],
        features: [
            'Instagram Post Templates',
            'Story Designs',
            'Facebook Cover Images',
            'Promotional Graphics',
            'Animated Elements'
        ]
    }
};

viewDesignBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const projectType = btn.getAttribute('data-project');
        const project = designProjects[projectType];
        
        modalBody.innerHTML = `
            <div class="design-showcase">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                
                <h3 style="color: var(--dark-gray); margin-top: var(--spacing-md); margin-bottom: var(--spacing-sm);">
                    <i class="fas fa-palette"></i> Color Palette
                </h3>
                <div class="color-palette">
                    ${project.colors.map(color => `
                        <div class="color-swatch" style="background: ${color};">
                            ${color}
                        </div>
                    `).join('')}
                </div>
                
                <h3 style="color: var(--dark-gray); margin-top: var(--spacing-md); margin-bottom: var(--spacing-sm);">
                    <i class="fas fa-check-circle"></i> Features
                </h3>
                <ul style="list-style: none; padding-left: 0;">
                    ${project.features.map(feature => `
                        <li style="padding: var(--spacing-xs) 0; color: var(--gray);">
                            <i class="fas fa-star" style="color: var(--primary-pink); margin-right: var(--spacing-xs);"></i>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
                
                <div class="design-gallery" style="margin-top: var(--spacing-md);">
                    <div class="design-item" style="background: linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]});">
                        <i class="fas fa-image"></i>
                    </div>
                    <div class="design-item" style="background: linear-gradient(135deg, ${project.colors[2]}, ${project.colors[3]});">
                        <i class="fas fa-paint-brush"></i>
                    </div>
                    <div class="design-item" style="background: linear-gradient(135deg, ${project.colors[1]}, ${project.colors[4]});">
                        <i class="fas fa-magic"></i>
                    </div>
                </div>
            </div>
        `;
        
        designModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

function closeModal() {
    designModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && designModal.classList.contains('active')) {
        closeModal();
    }
});

// ===== CV DROPDOWN TOGGLE =====
const cvToggle = document.getElementById('cvToggle');
const cvContent = document.getElementById('cvContent');
const toggleText = cvToggle.querySelector('.toggle-text');

cvToggle.addEventListener('click', () => {
    const isOpening = !cvContent.classList.contains('active');
    
    cvToggle.classList.toggle('active');
    cvContent.classList.toggle('active');
    
    // Update button text and icon
    if (isOpening) {
        toggleText.textContent = 'Hide CV';
        cvToggle.querySelector('i').className = 'fas fa-eye-slash';
        
        // Smooth scroll to show the expanding CV
        setTimeout(() => {
            cvContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
        
        // Animate skill bars when CV opens
        setTimeout(() => {
            animateSkillBars();
        }, 600);
    } else {
        toggleText.textContent = 'View CV';
        cvToggle.querySelector('i').className = 'fas fa-eye';
        
        // Scroll back to button when closing
        setTimeout(() => {
            cvToggle.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
});

// ===== CV SKILL BARS ANIMATION =====
const skillBars = document.querySelectorAll('.skill-progress-bar');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible && bar.style.width === '0px') {
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 100);
        }
    });
};

// Animate on scroll (only if CV is open)
window.addEventListener('scroll', () => {
    if (cvContent.classList.contains('active')) {
        animateSkillBars();
    }
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.portfolio-item, .skill-item, .contact-item');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        
        if (isVisible) {
            element.classList.add('reveal', 'active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PARALLAX EFFECT FOR FLOATING SHAPES =====
const shapes = document.querySelectorAll('.shape');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.05;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== CURSOR TRAIL EFFECT (Optional Enhancement) =====
let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== INTERSECTION OBSERVER FOR BETTER PERFORMANCE =====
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

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});

// ===== CONSOLE MESSAGE =====
console.log('%c✨ Welcome to Mireille\'s Portfolio! ✨', 'color: #FFB6D9; font-size: 20px; font-weight: bold;');
console.log('%cDesigned with love and creativity 💖', 'color: #D5AAFF; font-size: 14px;');
