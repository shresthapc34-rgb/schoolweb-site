document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
            
            // Animate hamburger to X
            const bars = mobileMenuBtn.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            // Reset hamburger
            const bars = mobileMenuBtn.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // Navbar Scroll Effect
    const navbar = classList = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.section-title, .about-content, .feature-box, .vmv-card, .program-card, .facility-item');
    animatedElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // Gallery Lightbox Logic
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-image');
    const captionText = document.getElementById('caption');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');

    let currentSlideIndex = 0;

    // Open Modal
    galleryItems.forEach((item, index) => {
        item.parentElement.addEventListener('click', () => {
            modal.classList.add('active');
            currentSlideIndex = index;
            showSlide(currentSlideIndex);
            document.body.style.overflow = 'hidden'; // Disable scroll
        });
    });

    // Close Modal
    function closeModalFunc() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Enable scroll
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Navigation
    function showSlide(index) {
        if (index >= galleryItems.length) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = galleryItems.length - 1;
        } else {
            currentSlideIndex = index;
        }
        
        const img = galleryItems[currentSlideIndex];
        modalImg.src = img.src;
        captionText.innerHTML = img.alt;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlideIndex + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlideIndex - 1);
        });
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeModalFunc();
        } else if (e.key === 'ArrowRight') {
            showSlide(currentSlideIndex + 1);
        } else if (e.key === 'ArrowLeft') {
            showSlide(currentSlideIndex - 1);
        }
    });
});
