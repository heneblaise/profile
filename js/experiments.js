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
            container.innerHTML = '<div class="spiral" aria-hidden="true"></div><label>Rotation <input type="range" min="0" max="45" value="12"></label>';
            const spiral = container.querySelector('.spiral');
            for (let i = 0; i < 24; i++) {
                const ring = document.createElement('span');
                ring.style.setProperty('--i', i);
                spiral.append(ring);
            }
            container.querySelector('input').oninput = e => spiral.style.setProperty('--angle', e.target.value + 'deg');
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
                swatch.onkeydown = e => {
                    if (['Enter',' '].includes(e.key)) { e.preventDefault(); swatch.click(); }
                };
                swatch.addEventListener('click', () => {
                    const hex = swatch.querySelector('.swatch-hex').textContent;
                    Promise.resolve().then(() => navigator.clipboard.writeText(hex))
                        .then(() => Toast.show('Color copied'))
                        .catch(() => Toast.show(hex, 'info'));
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
                    <span>Try it</span>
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
