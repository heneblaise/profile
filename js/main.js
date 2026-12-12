/* ============================================
   MAIN JAVASCRIPT
   Modern interactive portfolio engine
   Native Dialogs, Spotlight effects,
   Playground mini-apps, and robust accessibility
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    Navigation.init();
    SpotlightManager.init();
    ProjectsEngine.init();
    renderWebsites();
    ProjectExplorer.init();
    ExperimentsRenderer.init();
    setupProfile();
    AnimationManager.init();
    FooterYear.init();
    DialogManager.init();
});

/* --- Toast Notification System --- */
const Toast = {
    container: null,

    show(message, type = 'success', duration = 3000) {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            this.container.setAttribute('aria-live', 'polite');
            document.body.appendChild(this.container);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        const host = document.querySelector('dialog[open]') || document.body;
        if (this.container.parentNode !== host) host.append(this.container);
        this.container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('visible');
        });

        setTimeout(() => {
            toast.classList.remove('visible');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
};

/* --- Footer Year --- */
const FooterYear = {
    init() {
        const el = document.getElementById('current-year');
        if (el) el.textContent = new Date().getFullYear();
    }
};
