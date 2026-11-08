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
    HeroRotator.init();
    ProjectsEngine.init();
    ProjectExplorer.init();
    ExperimentsRenderer.init();
    CurrentlyBuildingRenderer.init();
    ContactForm.init();
    CopyAction.init();
    AnimationManager.init();
    AnimationManager.animateCounters();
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
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="toast-message">${message}</span>
        `;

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
        this.mobileMenu.classList.add('open');
        this.hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.hamburger.setAttribute('aria-expanded', 'true');
    },

    closeMenu() {
        if (!this.mobileMenu) return;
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

/* --- Spotlight Cursor Glow Effect --- */
const SpotlightManager = {
    init() {
        if (window.matchMedia('(pointer: coarse)').matches) return; // Skip on touch screens

        const updateSpotlight = (e) => {
            const cards = document.querySelectorAll('.project-card, .service-card, .experiment-card, .building-card, .about-highlight');
            cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        };

        window.addEventListener('mousemove', updateSpotlight, { passive: true });
    }
};

/* --- Hero Title Rotator --- */
const HeroRotator = {
    titles: [
        'Web Developer & Engineer',
        'Frontend UI/UX Specialist',
        'Interactive App Builder',
        'Open-Source Enthusiast'
    ],
    index: 0,
    element: null,

    init() {
        this.element = document.getElementById('hero-title');
        if (!this.element) return;

        this.element.textContent = this.titles[0];
        setInterval(() => this.rotate(), 3200);
    },

    rotate() {
        this.index = (this.index + 1) % this.titles.length;
        this.element.style.opacity = '0';
        this.element.style.transform = 'translateY(-8px)';

        setTimeout(() => {
            this.element.textContent = this.titles[this.index];
            this.element.style.opacity = '1';
            this.element.style.transform = 'translateY(0)';
        }, 250);
    }
};

/* --- Projects Engine --- */
const ProjectsEngine = {
    container: null,

    init() {
        this.container = document.getElementById('featured-projects-grid');
        if (!this.container) return;
        this.renderFeatured();
    },

    renderFeatured() {
        const featured = projects.filter((p) => p.featured);
        this.container.innerHTML = featured.map((p) => this.cardHTML(p)).join('');
        this.attachCardEvents(this.container);
    },

    cardHTML(project) {
        const statusClass = project.status.replace(/\s+/g, '-').toLowerCase();
        const techTags = project.technologies.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join('');

        return `
            <article class="project-card animate-on-scroll animate-fade-up" data-id="${project.id}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View details for ${project.title}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title} preview" loading="lazy">
                    <div class="project-overlay-badge">Quick View ↗</div>
                </div>
                <div class="project-content">
                    <div class="project-meta">
                        <span class="project-status ${statusClass}">
                            <span class="status-dot"></span>
                            ${this.formatStatus(project.status)}
                        </span>
                        <span class="project-year">${project.year}</span>
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-technologies">${techTags}</div>
                    <div class="project-footer">
                        <span class="project-view-btn">Inspect Project &rarr;</span>
                    </div>
                </div>
            </article>
        `;
    },

    attachCardEvents(container) {
        container.querySelectorAll('.project-card').forEach((card) => {
            const id = parseInt(card.dataset.id, 10);
            card.addEventListener('click', () => DialogManager.openProjectModal(id));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    DialogManager.openProjectModal(id);
                }
            });
        });
    },

    formatStatus(status) {
        return status.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
};

/* --- Project Explorer --- */
const ProjectExplorer = {
    grid: null,
    filters: [],
    searchInput: null,
    clearBtn: null,
    countEl: null,
    activeFilter: 'all',

    init() {
        this.grid = document.getElementById('explorer-grid');
        this.searchInput = document.getElementById('project-search');
        this.countEl = document.getElementById('projects-count');
        this.filters = document.querySelectorAll('.explorer-filters .filter-btn');

        if (!this.grid) return;

        this.renderAll();

        this.filters.forEach((btn) => {
            btn.addEventListener('click', () => {
                this.filters.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                this.activeFilter = btn.dataset.filter;
                this.renderAll();
            });
        });

        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.renderAll());
        }
    },

    getFiltered() {
        let list = [...projects];
        if (this.activeFilter !== 'all') {
            list = list.filter((p) => p.category === this.activeFilter);
        }
        const query = this.searchInput ? this.searchInput.value.toLowerCase().trim() : '';
        if (query) {
            list = list.filter((p) =>
                p.title.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                p.technologies.some((t) => t.toLowerCase().includes(query))
            );
        }
        return list;
    },

    renderAll() {
        const filtered = this.getFiltered();
        if (this.countEl) {
            this.countEl.textContent = `Showing ${filtered.length} of ${projects.length} projects`;
        }
        if (!filtered.length) {
            this.grid.innerHTML = `
                <div class="empty-state animate-fade-up">
                    <span class="empty-icon">🔍</span>
                    <h3>No matching projects found</h3>
                    <p>Try searching for a different skill, technology, or clear your query.</p>
                </div>
            `;
            return;
        }

        this.grid.innerHTML = filtered.map((p) => ProjectsEngine.cardHTML(p)).join('');
        ProjectsEngine.attachCardEvents(this.grid);
        AnimationManager.init();
    }
};

/* --- Native <dialog> Modal Manager (Modern Web Guidance) --- */
const DialogManager = {
    projectModal: null,
    experimentModal: null,

    init() {
        this.projectModal = document.getElementById('project-modal');
        this.experimentModal = document.getElementById('experiment-modal');

        // Apply light-dismiss fallback for browsers lacking native closedby="any"
        this.applyLightDismissFallback();

        // Listen for close events to reset return values
        if (this.projectModal) {
            this.projectModal.addEventListener('close', () => {
                this.projectModal.returnValue = '';
            });
        }
        if (this.experimentModal) {
            this.experimentModal.addEventListener('close', () => {
                this.experimentModal.returnValue = '';
                // Stop any running animation frames
                if (window.__stopPlaygroundAnimation) {
                    window.__stopPlaygroundAnimation();
                }
            });
        }
    },

    applyLightDismissFallback() {
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const outside = (e, dialog) => {
                const r = dialog.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
                let pressedOutside = false;
                dialog.addEventListener('pointerdown', (e) => {
                    pressedOutside = outside(e, dialog);
                });
                dialog.addEventListener('pointerup', (e) => {
                    if (pressedOutside && outside(e, dialog)) {
                        dialog.close();
                    }
                });
            });
        }
    },

    openProjectModal(projectId) {
        const project = projects.find((p) => p.id === projectId);
        if (!project || !this.projectModal) return;

        const statusClass = project.status.replace(/\s+/g, '-').toLowerCase();

        this.projectModal.innerHTML = `
            <div class="dialog-content">
                <div class="dialog-header">
                    <div class="project-meta">
                        <span class="project-status ${statusClass}">
                            <span class="status-dot"></span>
                            ${ProjectsEngine.formatStatus(project.status)}
                        </span>
                        <span class="project-year">${project.year}</span>
                    </div>
                    <form method="dialog">
                        <button class="dialog-close-btn" aria-label="Close dialog" autofocus>✕</button>
                    </form>
                </div>

                <div class="dialog-preview-wrapper">
                    <img src="${project.image}" alt="${project.title} full view" class="dialog-image">
                </div>

                <div class="dialog-body">
                    <h2 id="modal-title" class="dialog-title">${project.title}</h2>
                    <p class="dialog-desc">${project.description}</p>

                    <div class="dialog-section">
                        <h4>Built With</h4>
                        <div class="tag-row">
                            ${project.technologies.map((t) => `<span class="tag tag-accent">${t}</span>`).join('')}
                        </div>
                    </div>

                    ${project.features ? `
                    <div class="dialog-section">
                        <h4>Key Engineering Highlights</h4>
                        <ul class="features-checklist">
                            ${project.features.map((f) => `<li><span class="check-icon">✓</span><span>${f}</span></li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    <div class="dialog-actions">
                        <button type="button" class="btn btn-primary" onclick="Toast.show('Live demo launch simulated!', 'success')">
                            Explore Live Demo ↗
                        </button>
                        <form method="dialog" style="margin-left:auto">
                            <button class="btn btn-ghost" value="close">Close</button>
                        </form>
                    </div>
                </div>
            </div>
        `;

        this.projectModal.showModal();
    },

    openExperimentModal(experiment) {
        if (!this.experimentModal) return;

        this.experimentModal.innerHTML = `
            <div class="dialog-content experiment-dialog-content">
                <div class="dialog-header">
                    <div class="experiment-badge">${experiment.badge}</div>
                    <form method="dialog">
                        <button class="dialog-close-btn" aria-label="Close dialog" autofocus>✕</button>
                    </form>
                </div>

                <div class="dialog-body">
                    <h2 class="dialog-title">${experiment.icon} ${experiment.name}</h2>
                    <p class="dialog-desc">${experiment.description}</p>

                    <div id="playground-container" class="playground-container">
                        <!-- Loaded dynamically -->
                    </div>
                </div>
            </div>
        `;

        this.experimentModal.showModal();

        // Mount the specific interactive demo
        const container = document.getElementById('playground-container');
        PlaygroundEngine.mount(experiment.type, container);
    }
};

/* --- Interactive Playground Mini-Apps --- */
const PlaygroundEngine = {
    mount(type, container) {
        if (!container) return;

        if (type === 'interactive-particles') {
            this.mountParticles(container);
        } else if (type === 'interactive-palette') {
            this.mountPalette(container);
        } else if (type === 'interactive-typing') {
            this.mountTyping(container);
        } else if (type === 'interactive-memory') {
            this.mountMemory(container);
        } else if (type === 'interactive-code') {
            this.mountCode(container);
        } else {
            container.innerHTML = `<div class="interactive-sandbox-preview"><p>Interactive experience active! Try moving your mouse or interacting with the controls.</p></div>`;
        }
    },

    // 1. Interactive Canvas Particles
    mountParticles(container) {
        container.innerHTML = `
            <div class="particle-playground">
                <canvas id="particle-canvas" width="600" height="340"></canvas>
                <div class="playground-hint">Move your mouse or finger across the canvas to interact with particle gravity!</div>
            </div>
        `;

        const canvas = document.getElementById('particle-canvas');
        const ctx = canvas.getContext('2d');
        let width = canvas.width;
        let height = canvas.height;

        const particles = [];
        const numParticles = 45;
        const mouse = { x: -1000, y: -1000, radius: 100 };

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                radius: Math.random() * 2.5 + 1.5,
                color: i % 2 === 0 ? '#6366f1' : '#06b6d4'
            });
        }

        const onMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };
        canvas.addEventListener('mousemove', onMove);
        canvas.addEventListener('touchmove', (e) => {
            if (e.touches[0]) onMove(e.touches[0]);
        }, { passive: true });

        let running = true;
        window.__stopPlaygroundAnimation = () => { running = false; };

        const loop = () => {
            if (!running) return;
            ctx.clearRect(0, 0, width, height);

            // Update & draw particles
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Mouse interaction repulsion/attraction
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    p.x -= (dx / dist) * 2;
                    p.y -= (dy / dist) * 2;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();

                // Draw connecting constellation lines
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const d2 = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
                    if (d2 < 85) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${1 - d2 / 85})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(loop);
        };
        loop();
    },

    // 2. Harmonic Color Palette Generator
    mountPalette(container) {
        const generateColors = () => {
            const hues = [210, 260, 330, 160, 40, 190, 280];
            const baseHue = hues[Math.floor(Math.random() * hues.length)];
            return [
                { hex: `hsl(${baseHue}, 85%, 60%)`, name: 'Primary Accent' },
                { hex: `hsl(${(baseHue + 40) % 360}, 90%, 65%)`, name: 'Secondary' },
                { hex: `hsl(${(baseHue + 180) % 360}, 80%, 55%)`, name: 'Complement' },
                { hex: `hsl(${baseHue}, 20%, 92%)`, name: 'Surface Tint' },
                { hex: `hsl(${baseHue}, 45%, 15%)`, name: 'Deep Slate' }
            ];
        };

        const render = () => {
            const cols = generateColors();
            container.innerHTML = `
                <div class="palette-playground">
                    <div class="palette-swatches">
                        ${cols.map((c) => `
                            <div class="palette-swatch" style="background: ${c.hex}" role="button" tabindex="0" title="Click to copy ${c.hex}">
                                <div class="swatch-label">
                                    <span class="swatch-hex">${c.hex}</span>
                                    <span class="swatch-name">${c.name}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="palette-actions">
                        <button id="regen-palette" class="btn btn-primary">Generate Fresh Harmony 🎨</button>
                        <span class="playground-hint">Click any swatch to copy the color code!</span>
                    </div>
                </div>
            `;

            container.querySelectorAll('.palette-swatch').forEach((swatch) => {
                swatch.addEventListener('click', () => {
                    const hex = swatch.querySelector('.swatch-hex').textContent;
                    navigator.clipboard.writeText(hex).then(() => {
                        Toast.show(`Copied ${hex} to clipboard!`);
                    });
                });
            });

            const regenBtn = container.querySelector('#regen-palette');
            if (regenBtn) {
                regenBtn.addEventListener('click', () => {
                    render();
                });
            }
        };

        render();
    },

    // 3. Speed Typing Test Widget
    mountTyping(container) {
        const quotes = [
            "Clean code always looks like it was written by someone who cares.",
            "Simplicity is prerequisite for reliability and maintainability.",
            "Make it work, make it right, make it fast, and keep it accessible."
        ];
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        let startTime = null;

        container.innerHTML = `
            <div class="typing-playground">
                <div class="typing-prompt">${quote}</div>
                <input type="text" id="typing-input" class="form-input typing-field" placeholder="Start typing here..." autofocus>
                <div class="typing-metrics">
                    <div class="metric-pill"><span>WPM:</span> <strong id="wpm-display">0</strong></div>
                    <div class="metric-pill"><span>Accuracy:</span> <strong id="acc-display">100%</strong></div>
                </div>
            </div>
        `;

        const input = container.querySelector('#typing-input');
        const wpmEl = container.querySelector('#wpm-display');
        const accEl = container.querySelector('#acc-display');

        input.addEventListener('input', () => {
            if (!startTime) startTime = Date.now();
            const val = input.value;
            const elapsed = (Date.now() - startTime) / 60000;
            const words = val.trim().split(/\s+/).filter(Boolean).length;
            const wpm = elapsed > 0 ? Math.round(words / elapsed) : 0;
            wpmEl.textContent = wpm;

            let correctChars = 0;
            for (let i = 0; i < val.length; i++) {
                if (val[i] === quote[i]) correctChars++;
            }
            const accuracy = val.length > 0 ? Math.round((correctChars / val.length) * 100) : 100;
            accEl.textContent = `${accuracy}%`;

            if (val === quote) {
                Toast.show(`Brilliant! Finished at ${wpm} WPM with ${accuracy}% accuracy!`, 'success');
                input.disabled = true;
            }
        });
    },

    // 4. Memory Card Matching Game
    mountMemory(container) {
        const emojis = ['⚡', '🎨', '🚀', '💻'];
        const deck = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
        let flipped = [];
        let matched = 0;

        container.innerHTML = `
            <div class="memory-playground">
                <div class="memory-grid">
                    ${deck.map((emoji, idx) => `
                        <button class="memory-card" data-idx="${idx}" data-emoji="${emoji}">
                            <span class="card-back">?</span>
                            <span class="card-front">${emoji}</span>
                        </button>
                    `).join('')}
                </div>
                <div class="playground-hint">Match all 4 pairs!</div>
            </div>
        `;

        const cards = container.querySelectorAll('.memory-card');
        cards.forEach((card) => {
            card.addEventListener('click', () => {
                if (card.classList.contains('flipped') || card.classList.contains('matched') || flipped.length === 2) return;

                card.classList.add('flipped');
                flipped.push(card);

                if (flipped.length === 2) {
                    const [c1, c2] = flipped;
                    if (c1.dataset.emoji === c2.dataset.emoji) {
                        c1.classList.add('matched');
                        c2.classList.add('matched');
                        matched += 1;
                        flipped = [];
                        if (matched === emojis.length) {
                            setTimeout(() => {
                                Toast.show('Victory! You cleared the memory grid!', 'success');
                            }, 300);
                        }
                    } else {
                        setTimeout(() => {
                            c1.classList.remove('flipped');
                            c2.classList.remove('flipped');
                            flipped = [];
                        }, 700);
                    }
                }
            });
        });
    },

    // 5. Code Formatter & Linter
    mountCode(container) {
        const sampleCode = `{"project":"portfolio","version":2,"features":["clean-code","responsive","accessible"],"author":{"role":"developer"}}`;

        container.innerHTML = `
            <div class="code-playground">
                <div class="code-actions-bar">
                    <button id="format-btn" class="btn btn-primary btn-sm">Beautify JSON ✦</button>
                    <button id="minify-btn" class="btn btn-outline btn-sm">Minify</button>
                    <button id="sample-btn" class="btn btn-ghost btn-sm">Load Sample</button>
                    <span id="code-status" class="code-status-pill">Ready</span>
                </div>
                <textarea id="code-input" class="form-textarea code-editor" rows="7" placeholder="Paste or type JSON or code here...">${sampleCode}</textarea>
            </div>
        `;

        const textarea = container.querySelector('#code-input');
        const status = container.querySelector('#code-status');

        container.querySelector('#format-btn').addEventListener('click', () => {
            try {
                const parsed = JSON.parse(textarea.value);
                textarea.value = JSON.stringify(parsed, null, 2);
                status.textContent = 'Valid JSON ✓';
                status.className = 'code-status-pill success';
                Toast.show('Beautified valid JSON!');
            } catch (err) {
                status.textContent = 'Syntax error!';
                status.className = 'code-status-pill error';
                Toast.show('Invalid JSON syntax: ' + err.message, 'info');
            }
        });

        container.querySelector('#minify-btn').addEventListener('click', () => {
            try {
                const parsed = JSON.parse(textarea.value);
                textarea.value = JSON.stringify(parsed);
                status.textContent = 'Minified ✓';
                status.className = 'code-status-pill success';
                Toast.show('Minified successfully!');
            } catch (err) {
                status.textContent = 'Syntax error!';
                status.className = 'code-status-pill error';
                Toast.show('Invalid JSON syntax: ' + err.message, 'info');
            }
        });

        container.querySelector('#sample-btn').addEventListener('click', () => {
            textarea.value = sampleCode;
            status.textContent = 'Sample loaded';
            status.className = 'code-status-pill';
        });
    }
};

/* --- Experiments Renderer --- */
const ExperimentsRenderer = {
    init() {
        const container = document.getElementById('experiments-grid');
        if (!container) return;

        container.innerHTML = experiments.map((exp) => `
            <div class="experiment-card animate-on-scroll animate-fade-up" data-id="${exp.id}" role="button" tabindex="0" aria-label="Launch ${exp.name} demo">
                <div class="experiment-header">
                    <span class="experiment-icon">${exp.icon}</span>
                    <span class="experiment-pill">${exp.badge}</span>
                </div>
                <div class="experiment-info">
                    <div class="experiment-name">${exp.name}</div>
                    <div class="experiment-desc">${exp.description}</div>
                </div>
                <div class="experiment-cta">
                    <span>Launch Interactive Demo</span>
                    <span class="experiment-arrow">&rarr;</span>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.experiment-card').forEach((card) => {
            const id = card.dataset.id;
            const exp = experiments.find((e) => e.id === id);
            card.addEventListener('click', () => DialogManager.openExperimentModal(exp));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    DialogManager.openExperimentModal(exp);
                }
            });
        });
    }
};

/* --- Currently Building Interactive Tracker --- */
const CurrentlyBuildingRenderer = {
    init() {
        const container = document.getElementById('currently-building');
        if (!container) return;

        const data = currentlyBuilding;
        const render = () => {
            const total = data.tasks.length;
            const completed = data.tasks.filter((t) => t.done).length;
            const calculatedProgress = Math.round((completed / total) * 100);

            container.innerHTML = `
                <div class="building-card animate-on-scroll animate-fade-up">
                    <div class="building-header">
                        <div>
                            <span class="building-badge">Active Sprint WIP</span>
                            <h3 class="building-title">${data.title}</h3>
                        </div>
                        <div class="building-status-pill">
                            <span class="status-dot"></span> In Progress
                        </div>
                    </div>
                    <div class="building-progress">
                        <div class="progress-bar-wrapper">
                            <div class="progress-bar" style="width: ${calculatedProgress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>Sprint Completion</span>
                            <span><strong>${calculatedProgress}%</strong> (${completed}/${total} tasks)</span>
                        </div>
                    </div>
                    <div class="building-tasks">
                        <h4>Current Focus: ${data.currentTask}</h4>
                        <div class="task-list">
                            ${data.tasks.map((t) => `
                                <div class="task-item ${t.done ? 'done' : ''}" data-id="${t.id}" role="checkbox" aria-checked="${t.done}" tabindex="0">
                                    <span class="task-check">${t.done ? '✓' : ''}</span>
                                    <span class="task-label">${t.text}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            container.querySelectorAll('.task-item').forEach((item) => {
                item.addEventListener('click', () => {
                    const id = parseInt(item.dataset.id, 10);
                    const task = data.tasks.find((t) => t.id === id);
                    if (task) {
                        task.done = !task.done;
                        render();
                    }
                });
            });
        };

        render();
    }
};

/* --- Copy Email & Quick Actions --- */
const CopyAction = {
    init() {
        const copyBtns = document.querySelectorAll('.copy-email-btn');
        copyBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const email = btn.dataset.email || 'your@email.com';
                navigator.clipboard.writeText(email).then(() => {
                    Toast.show(`Copied ${email} to clipboard!`);
                }).catch(() => {
                    Toast.show(`Email: ${email}`);
                });
            });
        });
    }
};

/* --- Contact Form --- */
const ContactForm = {
    form: null,

    init() {
        this.form = document.getElementById('contact-form');
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        this.form.querySelectorAll('input, textarea').forEach((field) => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => {
                const group = field.closest('.form-group');
                if (group && group.classList.contains('error')) {
                    this.validateField(field);
                }
            });
        });
    },

    validateField(field) {
        const group = field.closest('.form-group');
        const errorEl = group ? group.querySelector('.form-error') : null;
        let valid = true;
        let message = '';

        if (!field.value.trim()) {
            valid = false;
            message = 'Please fill out this field.';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            valid = false;
            message = 'Please provide a valid email address.';
        }

        if (group) {
            group.classList.toggle('error', !valid);
        }
        if (errorEl) {
            errorEl.textContent = message;
        }

        return valid;
    },

    handleSubmit(e) {
        e.preventDefault();

        const fields = this.form.querySelectorAll('input, textarea');
        let allValid = true;

        fields.forEach((field) => {
            if (!this.validateField(field)) {
                allValid = false;
            }
        });

        if (!allValid) {
            return;
        }

        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="btn-spinner"></span> Sending...`;

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            this.form.reset();

            Toast.show('Thank you! Your message was sent successfully.', 'success', 5000);
        }, 1200);
    }
};

/* --- Footer Year --- */
const FooterYear = {
    init() {
        const el = document.getElementById('current-year');
        if (el) el.textContent = new Date().getFullYear();
    }
};
