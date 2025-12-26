document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-links');

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Mobile navigation toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Highlight active navigation link on scroll
    const sections = document.querySelectorAll('section');
    const options = {
        rootMargin: '-50% 0px -50% 0px', // When section center is in viewport
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active from all links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active to the current section's link
                const currentLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (currentLink) {
                    currentLink.classList.add('active');
                }
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Special handling for the hero section to activate "About" link
    // when hero is scrolled past
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                // If hero is out of view, ensure 'About' is active
                const aboutLink = document.querySelector('.nav-links a[href="#about"]');
                if (aboutLink && !aboutLink.classList.contains('active')) {
                     navLinks.forEach(link => link.classList.remove('active')); // Clear others
                    aboutLink.classList.add('active');
                }
            } else {
                // If hero is in view, no link should be active or the first section (About) would be
                // This logic is simplified for basic "is it visible" approach
                // A better approach involves checking which section's TOP is closest to viewport top
                // but the 50% threshold for other sections often works well.
            }
        });
    }, {
        threshold: 0.1 // When 10% of hero is still visible
    });

    const heroSection = document.getElementById('hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
});