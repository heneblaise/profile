/* ============================================
   PROJECT DATA & EXPERIMENTS
   Featuring: Did You Know?, Brainly Arena, and CV Designer
   ============================================ */

const projects = [
    {
        id: 1,
        title: "Did You Know? — Fun Facts Explorer",
        description: "Explore short facts by topic and bookmark the ones worth revisiting.",
        challenge: "Random discovery makes a favorite fact hard to find again.",
        approach: "Topic filters narrow the collection. Bookmarks stay in local storage so readers can return to a fact on the same device.",
        category: "website",
        technologies: ["JavaScript (ES6+)", "REST Fetch API", "CSS Grid & Flexbox", "Local Storage"],
        image: "assets/images/project-did-you-know.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "",
        github: "",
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
        description: "Race the clock in a quiz and compare your score on the leaderboard.",
        challenge: "A countdown keeps the pace up but leaves little time to learn from mistakes.",
        approach: "The quiz separates timed answers from explanations. Streaks reward consecutive correct answers while feedback explains each result.",
        category: "web-app",
        technologies: ["JavaScript", "CSS Custom Properties", "Timer Engine", "Leaderboard System"],
        image: "assets/images/project-brainly.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "",
        github: "",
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
        description: "Edit a résumé, preview layout changes and export a PDF.",
        challenge: "Switching between writing and print preview interrupts editing.",
        approach: "A split view pairs structured inputs with a live preview. Print styles control PDF layout, and local storage keeps drafts between visits.",
        category: "tool",
        technologies: ["JavaScript", "Print CSS / PDF Engine", "Local Storage", "CSS Grid"],
        image: "assets/images/project-cv-designer.svg",
        year: "2026",
        status: "completed",
        featured: true,
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        featured: false,
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        liveDemo: "",
        github: "",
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
        description: "Generate and copy an HSL color palette",
        icon: "🎨",
        type: "interactive-palette",
        badge: "Interactive Tool"
    },
    {
        id: "typing",
        name: "Speed Typing Test",
        description: "Measure typing speed and accuracy on a short quote",
        icon: "⌨",
        type: "interactive-typing",
        badge: "Playable Widget"
    },
    {
        id: "memory",
        name: "Memory Card Match",
        description: "Find all four matching pairs",
        icon: "🃏",
        type: "interactive-memory",
        badge: "Mini Game"
    },
    {
        id: "css-art",
        name: "Pure CSS Geometric Art",
        description: "Adjust the rotation of nested CSS shapes",
        icon: "◈",
        type: "interactive-art",
        badge: "CSS Only"
    },
    {
        id: "code-beautifier",
        name: "Code Formatter & Linter",
        description: "Format, minify and validate JSON",
        icon: "⟨/⟩",
        type: "interactive-code",
        badge: "Developer Tool"
    }
];
