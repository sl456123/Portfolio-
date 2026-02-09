document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.querySelector('.nav-links-container');
    const navLinks = document.getElementById('nav-links');
    const header = document.getElementById('header');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!navLinksContainer.contains(event.target) && !hamburger.contains(event.target) && navLinksContainer.classList.contains('active')) {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Handle active navigation link and header scroll
    const sections = document.querySelectorAll('section');
    const navLinksArray = Array.from(navLinks.querySelectorAll('a'));

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinksArray.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });

        // Add a class to the header on scroll
        if (window.scrollY > 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});