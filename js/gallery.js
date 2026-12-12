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
                        <span class="project-view-btn">Project details &rarr;</span>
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
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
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
        this.grid.querySelectorAll('.animate-on-scroll').forEach(card => AnimationManager.observer?.unobserve(card));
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
        AnimationManager.init(this.grid);
    }
};

function renderWebsites() {
    const list = document.querySelector('#site-list');
    for (const site of websites) {
        if (!site.name || !isWebLink(site.url)) continue;
        const card = document.createElement('article');
        const heading = document.createElement('h3');
        const link = document.createElement('a');
        link.href = site.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = site.name + ' ↗';
        heading.append(link);
        const role = document.createElement('p');
        role.textContent = site.role || '';
        card.append(heading, role);
        list.append(card);
    }
    document.querySelector('#sites').hidden = !list.childElementCount;
}
