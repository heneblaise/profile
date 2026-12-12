/* --- Navigation --- */
const Navigation = {
    navbar: null,
    hamburger: null,
    mobileMenu: null,
    links: [],

    init() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.mobileMenu = document.querySelector('.mobile-menu');
        this.links = document.querySelectorAll('.nav-links a, .mobile-menu a');

        if (!this.navbar) return;

        window.addEventListener('scroll', () => this.onScroll(), { passive: true });
        this.onScroll();
        matchMedia('(min-width: 768px)').addEventListener('change', () => this.closeMenu());

        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }

        this.links.forEach((link) => {
            link.addEventListener('click', () => this.closeMenu());
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.mobileMenu && this.mobileMenu.classList.contains('open')) {
                this.closeMenu();
            }
        });

        document.addEventListener('click', (e) => {
            if (this.mobileMenu && this.mobileMenu.classList.contains('open')) {
                if (!this.mobileMenu.contains(e.target) && !this.hamburger.contains(e.target)) {
                    this.closeMenu();
                }
            }
        });

        this.setActiveLink();
        window.addEventListener('scroll', () => this.setActiveLink(), { passive: true });
    },

    onScroll() {
        if (window.scrollY > 40) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    },

    toggleMenu() {
        const isOpen = this.mobileMenu.classList.contains('open');
        if (isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    },

    openMenu() {
        this.mobileMenu.inert = false;
        this.mobileMenu.classList.add('open');
        this.hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.hamburger.setAttribute('aria-expanded', 'true');
    },

    closeMenu() {
        if (!this.mobileMenu) return;
        if (this.mobileMenu.contains(document.activeElement)) this.hamburger.focus();
        this.mobileMenu.inert = true;
        this.mobileMenu.classList.remove('open');
        this.hamburger.classList.remove('active');
        document.body.style.overflow = '';
        this.hamburger.setAttribute('aria-expanded', 'false');
    },

    setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                this.links.forEach((link) => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else if (link.getAttribute('href')?.startsWith('#')) {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }
};

const SpotlightManager = {
    init() {
        if (matchMedia('(pointer: coarse)').matches) return;
        document.addEventListener('pointermove', event => {
            const card = event.target.closest('.project-card, .service-card, .experiment-card, .about-highlight');
            if (!card) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', (event.clientX - box.left) + 'px');
            card.style.setProperty('--mouse-y', (event.clientY - box.top) + 'px');
        }, {passive:true});
    }
};
