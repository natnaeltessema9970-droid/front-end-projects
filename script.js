document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle Functionality
    const mobileMenuBtn = document.querySelector('#menuToggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileMenuBtn.getAttribute('aria-expanded') !== 'true';
            mainNav.classList.toggle('active', isOpen);
            mobileMenuBtn.classList.toggle('open', isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                mainNav.classList.remove('active');
                mobileMenuBtn.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Close mobile menu when clicking a navigation link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // 2. Interactive Feedback for "Request a Quote" Buttons
    const quoteButtons = document.querySelectorAll('.btn-outline, .btn-primary, .btn-secondary');
    
    quoteButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // If the button is an anchor link pointing to a section, let it scroll. 
            // If it's meant to trigger a modal or form, we can handle it here:
            const href = button.getAttribute('href');
            if (href && href.startsWith('#')) {
                // Allows smooth anchor navigation
                return; 
            }
            
            // Example custom interaction for action buttons
            console.log("Quote inquiry button clicked.");
        });
    });

    // 3. Simple Dynamic Greeting or Notification in Console
    console.log("Apex Stationery PLC Front-End Initialized Successfully.");
});