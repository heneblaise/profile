/* ============================================
   THEME SYSTEM
   Dark/Light mode with localStorage persistence
   and system preference synchronization
   ============================================ */

const ThemeManager = {
    STORAGE_KEY: 'portfolio-theme',
    toggle: null,

    init() {
        this.toggle = document.getElementById('theme-toggle');
        if (!this.toggle) return;

        const saved = this.preference();
        if (saved) {
            this.set(saved);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            this.set('dark');
        } else {
            this.set('light');
        }

        this.toggle.addEventListener('click', () => this.toggleTheme());

        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.preference()) {
                this.set(e.matches ? 'dark' : 'light');
            }
        });
    },

    preference() {
        try { return localStorage.getItem(this.STORAGE_KEY); } catch { return null; }
    },

    get() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    },

    set(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.style.colorScheme = theme;

        this.updateIcon(theme);
    },

    toggleTheme() {
        const current = this.get();
        const next = current === 'dark' ? 'light' : 'dark';
        this.set(next);
        try { localStorage.setItem(this.STORAGE_KEY, next); } catch { /* Session only */ }
    },

    updateIcon(theme) {
        if (!this.toggle) return;
        const isDark = theme === 'dark';
        this.toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
        this.toggle.setAttribute('title', `Switch to ${isDark ? 'light' : 'dark'} mode`);
        
        // Crisp modern SVG icon
        this.toggle.innerHTML = isDark
            ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
            : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
};
