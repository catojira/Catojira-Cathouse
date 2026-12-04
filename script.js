document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('section[id]');
    const header = document.querySelector('.site-header');

    // Buka/tutup menu di layar kecil
    navToggle.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Tutup menu otomatis setelah salah satu link diklik (khusus mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Highlight menu navbar sesuai section yang sedang terlihat saat scroll
    function setActiveLink() {
        let currentSectionId = '';
        const headerHeight = header ? header.offsetHeight : 0;
        const scrollPosition = window.scrollY + headerHeight + 10;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkTarget = link.getAttribute('href').substring(1);
            if (linkTarget === currentSectionId) {
                link.classList.add('active');
            }
        });
    }

    setActiveLink();
    window.addEventListener('scroll', setActiveLink);
});
