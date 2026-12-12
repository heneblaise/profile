const AnimationManager = {
    observer: null,

    init(root = document) {
        const elements = root.querySelectorAll('.animate-on-scroll:not(.visible)');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) {
            elements.forEach(element => element.classList.add('visible'));
            return;
        }
        if (!this.observer) {
            this.observer = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add('visible');
                    this.observer.unobserve(entry.target);
                }
            });
        }
        elements.forEach(element => this.observer.observe(element));
    }
};
