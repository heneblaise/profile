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
                        <h4>Features</h4>
                        <ul class="features-checklist">
                            ${project.features.map((f) => `<li><span class="check-icon">✓</span><span>${f}</span></li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    <div class="dialog-actions">

                        <form method="dialog" style="margin-left:auto">
                            <button class="btn btn-ghost" value="close">Close</button>
                        </form>
                    </div>
                </div>
            </div>
        `;

        const body = this.projectModal.querySelector('.dialog-body');
        if (project.challenge) {
            const section = document.createElement('section');
            section.className = 'dialog-section';
            for (const [title, copy] of [['Challenge', project.challenge], ['Approach', project.approach]]) {
                const heading = document.createElement('h3');
                heading.textContent = title;
                const paragraph = document.createElement('p');
                paragraph.textContent = copy;
                section.append(heading, paragraph);
            }
            body.querySelector('.dialog-desc').after(section);
        }
        const actions = body.querySelector('.dialog-actions');
        for (const [label, url] of [['Live demo ↗', project.liveDemo], ['Source code ↗', project.github]]) {
            if (!isWebLink(url)) continue;
            const link = document.createElement('a');
            link.href = url;
            link.className = 'btn btn-outline';
            link.textContent = label;
            link.target = '_blank';
            link.rel = 'noopener';
            actions.insertBefore(link, actions.querySelector('form'));
        }
        this.projectModal.showModal();
        this.projectModal.scrollTop = 0;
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
