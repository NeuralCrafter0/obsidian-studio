# Obsidian Studio

Immersive agency portfolio — cosmic WebGL hero, scroll-driven story, glass cards, and motion craft.

## Project structure

```
obsidian-studio/
├── index.html              # HTML shell (markup only)
├── package.json            # Dependencies & scripts
├── vite.config.js          # Dev server (port 8765)
├── README.md
├── docs/
│   ├── WORKFLOW.md         # How we build phase-by-phase
│   └── PHASES.md           # What's done / what's next
├── legacy/
│   └── index.monolith.html # Original single-file backup
└── src/
    ├── styles/
    │   ├── main.css
    │   ├── mobile.css
    │   ├── story.css
    │   ├── nav.css
    │   ├── contact.css
    │   └── case-study.css        # All styles
    └── js/
        ├── main.js         # App entry point
        ├── cosmic/
        │   └── scene.js    # Three.js shader + particles
        ├── hero/
        │   └── preloader.js
        ├── scroll/
        │   ├── experience.js
        │   └── story.js
        ├── cursor/
        │   └── ship-cursor.js
        ├── work/
        │   ├── case-studies.js
        │   └── case-study-panel.js
        ├── contact/
        │   └── contact-form.js
        ├── nav/
        │   └── site-nav.js
        └── utils/
            └── split-lines.js
```

## Run locally

```bash
cd obsidian-studio
npm install
npm run dev
```

Opens at **http://localhost:8765**

## Build for production

```bash
npm run build
npm run preview
```

Output goes to `dist/`.

## Why it started as one file

Early phases used a single `index.html` so we could iterate fast in the browser — build → review → fix before the next step. The site is now split into proper modules; the old file is kept in `legacy/` for reference.