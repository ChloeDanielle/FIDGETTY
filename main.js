document.addEventListener('DOMContentLoaded', () => {
    // 1. Cart Functionality
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Update counts
            cartCount++;
            cartCountElement.textContent = cartCount;

            // Simple visual feedback
            const originalText = this.textContent;
            this.textContent = 'ACQUIRED...';
            this.style.backgroundColor = 'var(--neon-pink)';
            this.style.color = '#fff';
            this.style.borderColor = 'var(--neon-pink)';
            this.style.boxShadow = '0 0 20px var(--neon-pink)';

            // Reset button after slight delay
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = 'rgba(0, 255, 255, 0.1)';
                this.style.color = 'var(--neon-cyan)';
                this.style.borderColor = 'var(--neon-cyan)';
                this.style.boxShadow = 'none';
            }, 1000);

            // Pop animation for cart icon
            cartCountElement.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCountElement.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll Reveal Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(section => {
        observer.observe(section);
    });

    // Initialize first section immediately
    setTimeout(() => {
        document.querySelector('#home').classList.add('visible');
    }, 100);


    // 4. Form Submissions (Mock)
    const newsletterForm = document.getElementById('newsletter-form');
    if(newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const msgEl = document.getElementById('newsletter-msg');
            msgEl.textContent = "COMM-LINK ESTABLISHED. 10% DISCOUNT CODE SENT.";
            newsletterForm.reset();
            setTimeout(() => { msgEl.textContent = ""; }, 4000);
        });
    }

    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const msgEl = document.getElementById('contact-msg');
            msgEl.textContent = "ENCRYPTED MESSAGE TRANSMITTED TO MAINFRAME.";
            contactForm.reset();
            setTimeout(() => { msgEl.textContent = ""; }, 4000);
        });
    }

    // 5. Video Play Button (Mock)
    const playBtn = document.getElementById('play-btn');
    if(playBtn) {
        playBtn.addEventListener('click', () => {
            // In a real app, this would trigger an embedded video
            alert("INITIATING VIDEO PROTOCOL... (Video placeholder)");
        });
    }
});
