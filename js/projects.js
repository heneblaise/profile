/* ============================================
   PROJECT DATA & EXPERIMENTS
   Featuring: Did You Know?, Brainly Arena, and CV Designer
   ============================================ */

const projects = [
    {
        id: 1,
        title: "Did You Know? — Fun Facts Explorer",
        description: "An engaging curiosity platform where users discover mind-blowing, verified fun facts about science, history, space, and nature with interactive topic filters and daily updates.",
        category: "website",
        technologies: ["JavaScript (ES6+)", "REST Fetch API", "CSS Grid & Flexbox", "Local Storage"],
        image: "assets/images/project-did-you-know.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "#demo-did-you-know",
        features: [
            "Categorized discovery across Science, Space, History, and Nature",
            "Random fact generator with smooth card flip animations",
            "Bookmark and save favorite trivia facts to local storage",
            "One-click fact share to clipboard and social channels",
            "Curated database of over 1,200+ surprising verified facts"
        ]
    },
    {
        id: 2,
        title: "Brainly — Knowledge & Rank Arena",
        description: "A competitive knowledge-testing web app where users test their knowledge across diverse topics, race against the clock, earn scores, and see where they rank on the leaderboard.",
        category: "web-app",
        technologies: ["JavaScript", "CSS Custom Properties", "Timer Engine", "Leaderboard System"],
        image: "assets/images/project-brainly.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "#demo-brainly",
        features: [
            "Diverse quiz topics: Computer Science, General Knowledge, Science, and History",
            "Timed question arena with streak multipliers and real-time score calculation",
            "Global and local tier rankings showing your top percentile standing",
            "Instant answer explanation modal after each challenge",
            "Responsive, touch-optimized button selection for mobile & desktop"
        ]
    },
    {
        id: 3,
        title: "CV Designer — Instant Resume Builder",
        description: "A fast, intuitive CV builder enabling job-seekers to craft, style, customize templates, and download their professional ATS-ready resume in minutes.",
        category: "tool",
        technologies: ["JavaScript", "Print CSS / PDF Engine", "Local Storage", "CSS Grid"],
        image: "assets/images/project-cv-designer.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "#demo-cv-designer",
        features: [
            "Real-time dual-pane live CV preview as you edit your details",
            "Multiple professional template styles (Modern, Minimal, Executive)",
            "Instant high-resolution PDF download in under 2 minutes",
            "Local auto-save keeping resume drafts secure in browser storage",
            "Structured sections for Experience, Education, Skills, and Projects"
        ]
    },
    {
        id: 4,
        title: "E-Commerce Analytics Engine",
        description: "A high-performance analytics dashboard featuring real-time transaction tracking, customer lifetime value projections, and responsive SVG visual charts.",
        category: "web-app",
        technologies: ["JavaScript (ESNext)", "HTML5 Canvas", "CSS Variables", "REST API"],
        image: "assets/images/project-01.svg",
        year: "2026",
        status: "completed",
        featured: false,
        liveDemo: "#demo-ecommerce",
        features: [
            "Real-time revenue & conversion rate visualization",
            "Inventory alert triggers with automatic stock level warnings",
            "Filterable responsive data grids with client-side sorting",
            "Dark & light theme support via modern CSS color-scheme",
            "One-click CSV & PDF business report exporter"
        ]
    },
    {
        id: 5,
        title: "Atmosphere — Weather App",
        description: "A minimalist weather application utilizing OpenWeather APIs with dynamic SVG animations, geolocation auto-detection, and 5-day predictive forecasts.",
        category: "web-app",
        technologies: ["JavaScript", "Modern Fetch API", "CSS Grid", "Geolocation API"],
        image: "assets/images/project-02.svg",
        year: "2026",
        status: "completed",
        featured: false,
        liveDemo: "#demo-weather",
        features: [
            "Geolocation auto-discovery with worldwide city search",
            "5-day granular forecast with high/low temperature spreads",
            "Real-time atmospheric pressure, wind bearing, and humidity gauges",
            "Dynamic background shifts mirroring live local weather conditions",
            "Instant Celsius and Fahrenheit unit conversion toggle"
        ]
    },
    {
        id: 6,
        title: "Pixel Dungeon: Roguelike",
        description: "A retro-inspired dungeon crawler engineered entirely with pure JavaScript and HTML5 Canvas. Features procedural room generation and turn-based battle mechanics.",
        category: "game",
        technologies: ["JavaScript", "HTML5 Canvas", "State Machines", "Algorithms"],
        image: "assets/images/project-03.svg",
        year: "2025",
        status: "completed",
        featured: true,
        liveDemo: "#demo-dungeon",
        features: [
            "Procedural labyrinth dungeon generation algorithm",
            "Turn-based tactical combat and enemy AI pathfinding",
            "Persistent inventory, equipped items, and health/mana pools",
            "Custom sprite rendering engine with 60fps canvas loop",
            "Touch virtual joystick and WASD/Arrow keyboard bindings"
        ]
    },
    {
        id: 7,
        title: "InkFlow Markdown Studio",
        description: "A real-time dual-pane Markdown editor with live preview rendering, syntax highlighting, word count telemetry, and export to sanitized HTML/PDF.",
        category: "tool",
        technologies: ["JavaScript", "Regex Parsers", "DOM Sanitization", "Local Storage"],
        image: "assets/images/project-04.svg",
        year: "2026",
        status: "completed",
        featured: false,
        liveDemo: "#demo-markdown",
        features: [
            "Synchronous side-by-side split pane scrolling",
            "Live Markdown compiler supporting GFM tables and checklists",
            "Secure sanitization preventing XSS injections",
            "Persistent auto-saving to local storage with version history",
            "Export directly to clean HTML, Markdown file, or print-ready PDF"
        ]
    },
    {
        id: 8,
        title: "CyberSnake Neon Arcade",
        description: "A hyper-polished, cyberpunk re-imagining of the classic snake arcade game featuring particle death effects, neon trails, and dynamic difficulty scaling.",
        category: "game",
        technologies: ["JavaScript", "HTML5 Canvas", "CSS Glow Shaders", "Game Loop"],
        image: "assets/images/project-06.svg",
        year: "2025",
        status: "completed",
        featured: false,
        liveDemo: "#demo-snake",
        features: [
            "Buttery-smooth 60fps game loop powered by requestAnimationFrame",
            "Interactive particle bursts when consuming energy orbs",
            "Custom collision engine with progressive speed curves",
            "High-score persistence with local leaderboard ranks",
            "Responsive swipe controls for touchscreens"
        ]
    },
    {
        id: 9,
        title: "TaskPulse Pro Kanban",
        description: "An intuitive productivity suite with drag-and-drop Kanban workflow boards, priority tagging, sprint countdowns, and progress telemetry.",
        category: "web-app",
        technologies: ["HTML Drag & Drop API", "CSS Grid", "Modern JavaScript", "IndexedDB"],
        image: "assets/images/project-07.svg",
        year: "2026",
        status: "in-development",
        featured: false,
        liveDemo: "#demo-kanban",
        features: [
            "Native HTML5 Drag and Drop across multiple sprint lanes",
            "Priority tags (Urgent, Dev, Review) with color indicators",
            "Task search and instant filter by tag or keyword",
            "IndexedDB offline persistence for instant page loads",
            "Keyboard shortcuts for lightning-fast task creation"
        ]
    },
    {
        id: 10,
        title: "SaaSFlow Conversion Template",
        description: "A conversion-optimized SaaS marketing landing page engineered with fluid typography, responsive container queries, and glassmorphic micro-interactions.",
        category: "website",
        technologies: ["Modern CSS", "HTML5", "Responsive Design", "A11y"],
        image: "assets/images/project-08.svg",
        year: "2025",
        status: "completed",
        featured: false,
        liveDemo: "#demo-saasflow",
        features: [
            "Fully accessible AA contrast ratios and keyboard navigation",
            "Fluid typography leveraging CSS clamp() and container queries",
            "Interactive pricing calculator with monthly/annual discount switch",
            "Validated contact form with asynchronous mock endpoint",
            "Sub-second load times and zero layout shifts"
        ]
    }
];

const experiments = [
    {
        id: "particles",
        name: "Canvas Particles",
        description: "Interactive particle constellation physics",
        icon: "✦",
        type: "interactive-particles",
        badge: "Live Interactive"
    },
    {
        id: "palette",
        name: "Harmonic Palette Generator",
        description: "Generate & copy modern accessible hex palettes",
        icon: "🎨",
        type: "interactive-palette",
        badge: "Interactive Tool"
    },
    {
        id: "typing",
        name: "Speed Typing Test",
        description: "Measure your WPM & accuracy in 30 seconds",
        icon: "⌨",
        type: "interactive-typing",
        badge: "Playable Widget"
    },
    {
        id: "memory",
        name: "Memory Card Match",
        description: "Fast-paced card matching game with score timer",
        icon: "🃏",
        type: "interactive-memory",
        badge: "Mini Game"
    },
    {
        id: "css-art",
        name: "Pure CSS Geometric Art",
        description: "Complex vector composition without canvas or SVGs",
        icon: "◈",
        type: "interactive-art",
        badge: "CSS Only"
    },
    {
        id: "code-beautifier",
        name: "Code Formatter & Linter",
        description: "Instant JSON & JavaScript formatting with syntax validation",
        icon: "⟨/⟩",
        type: "interactive-code",
        badge: "Developer Tool"
    }
];

const currentlyBuilding = {
    title: "Real-Time Collaborative Code Playground",
    progress: 82,
    currentTask: "WebSocket multi-cursor sync & AST diffing",
    tasks: [
        { id: 1, text: "In-browser WebAssembly compiler runner", done: true },
        { id: 2, text: "Monaco-style syntax highlighting & tokenization", done: true },
        { id: 3, text: "WebSocket real-time multi-cursor sync", done: true },
        { id: 4, text: "Live collaborative cursor & presence channel", done: false },
        { id: 5, text: "Docker sandbox execution environment", done: false }
    ]
};
