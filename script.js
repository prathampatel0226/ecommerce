// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
        }
    });
});

// Add to Cart functionality (placeholder)
document.querySelectorAll('.btn-small').forEach(button => {
    button.addEventListener('click', () => {
        // Update cart badge
        const cartBadge = document.querySelector('.cart-badge');
        const currentCount = parseInt(cartBadge.textContent);
        cartBadge.textContent = currentCount + 1;
        
        // Visual feedback
        button.textContent = 'Added!';
        button.style.background = '#10b981';
        
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.background = '';
        }, 1500);
    });
});

// Favorite button toggle
document.querySelectorAll('.product-favorite').forEach(button => {
    button.addEventListener('click', function() {
        const svg = this.querySelector('svg');
        const path = svg.querySelector('path');
        
        if (svg.getAttribute('fill') === 'currentColor') {
            svg.setAttribute('fill', 'none');
            path.setAttribute('fill', 'none');
        } else {
            svg.setAttribute('fill', 'currentColor');
            path.setAttribute('fill', '#ef4444');
        }
    });
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');
const newsletterBtn = document.querySelector('.newsletter-btn');

newsletterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (newsletterInput.value && newsletterInput.value.includes('@')) {
        newsletterInput.value = '';
        newsletterInput.placeholder = 'Thanks for subscribing!';
        
        setTimeout(() => {
            newsletterInput.placeholder = 'Your email';
        }, 3000);
    } else {
        newsletterInput.style.borderColor = '#ef4444';
        
        setTimeout(() => {
            newsletterInput.style.borderColor = '';
        }, 2000);
    }
});
