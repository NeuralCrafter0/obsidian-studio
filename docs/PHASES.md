# Phases

## Phase 1 — Hero (approved)

- Cosmic flow shader background
- ~18k curl-noise particles + bloom
- `textProximity()` readability balance
- GSAP preloader + title reveal
- Spaceship cursor

## Phase 2 — Scroll content

- Pinned philosophy story
- Capabilities glass cards (jewel tones + viz)
- Work project cards
- Impact stats + CTA
- Card reveal: play once on scroll down, reset from top
- Lenis smooth scroll (desktop) + GSAP ScrollTrigger sync

## Typography

- Big text: Instrument Serif + Syne
- Small text: Google Sans Flex weight 900

## Phase 3 — Work / Case Studies

- Clickable work cards with year + role metadata
- Glass slide-in case study panel (Challenge → Approach → Outcome)
- Stack chips + highlight stat per project
- Calm GSAP open/close (slide from right; sheet on mobile)
- Escape key + backdrop close

## Phase 4 — Contact

- Glass inquiry form (name, email, company, project type, message)
- Two-column layout: intro + form
- Validation + focus states
- mailto handoff with pre-filled body
- Success overlay with calm GSAP reveal

## Phase 5 — Navigation

- Fixed glass nav bar (appears after hero)
- Section jumps: Story, Capabilities, Work, Impact, Contact
- Top scroll progress bar
- Active section highlight on scroll
- Mobile hamburger menu
- Nav hides when case study panel is open

## Phase 6 — Mobile polish

- Responsive grids (single column cards/work)
- Safe-area insets (notched phones)
- 48px touch targets on buttons/inputs
- 16px form inputs (prevents iOS zoom)
- Ship cursor + card tilt disabled on touch
- Reduced motion support
- Tighter hero/story/stats spacing on small screens

## Phase 7 — Story refine

- Glass frame panel with soft accent glow
- Stacked absolute lines (cleaner transitions)
- Blur + scale exit on previous lines
- Progress dots with glow when lit
- "Scroll to unfold" hint fades on first beat
- Dedicated `story.js` + `story.css`
- Smoother scrub pacing (1.15)

## Hero Descent (big moment)

- Pinned wormhole entry (~480vh desktop)
- Concentric portal rings + radial streaks ignite on scroll
- Giant beat typography: **Descend → Through → Wonder**
- Cosmic camera dive synced per beat (22 → 18.6 → release)
- Finale: portal opens — "Story begins" handoff to philosophy
- Scrub-safe: opacity/scale/position only — no blur, no flash
- Mobile: compact 220vh word pass (no pin)

## Contact Gateway (big moment)

- Pinned launchpad finale (~420vh desktop)
- Docking ring + 3 arms ignite per beat
- Giant typography: **Ready · Build · Launch**
- Each beat surfaces a promise (48hr reply, strategy call, email)
- Finale: all arms live → "Send your inquiry" → form scrubs in
- Dedicated `#contact` section after Impact Monument
- No duplicate card grid — form only after gateway

## Capabilities Engine (big moment)

- Pinned orbital power core with 4 capability nodes
- SVG energy beams draw from core on scroll
- Per-beat panel: title, description, tech chip
- Finale: all nodes + beams online — "Full stack. One studio."
- Desktop + mobile compact pinned engine
- Glass card grid removed; reduced-motion text fallback only

## Impact Monument (big moment)

- Pinned full-viewport stat showcase (4 beats)
- One giant number per scroll act with color sky + orbital ring
- Counter scrubs with scroll (48 → 12 → 8 → 100%)
- Per-stat cosmic mood tint (sage, gold, blue, violet)
- Mobile: stacked monument slides
- Contact form follows after monument release

## Story Worlds (big moment)

- Giant viewport typography behind the glass story panel
- Beat 1: **Pages** rises → strikethrough → shatters away
- Beat 2: **Worlds** scales to dominate center
- Beat 3: **Motion · Physics · Story** converge from edges
- Synced to pinned story scroll scrub

## Work Theater (big moment)

- Pinned fullscreen showcase per project (~480vh)
- Huge browser mockup center stage — real Meridian / Éclat / Orbit UI
- Giant project name backdrop + color sky per brand
- Scroll-driven in-mockup motion: chart draw, editorial reveal, dashboard bars
- Gallery thumbs per project (pinned scroll, dashboard, particles, etc.)
- Glass info panel with stat + case study CTA
- Mobile: compact pinned theater (no stacked cards)

## Phase 9 — Real work visuals

- Browser-frame UI mockups per project (Meridian, Éclat, Orbit)
- Card + case study panel variants from `work-visuals.js`
- Fintech chart, luxury editorial, SaaS dashboard compositions
- Case study screen gallery (3 thumbs per project)
- Shared visual source — cards hydrate on load, panel on open

## Phase 8 — Scroll atmosphere

- Section-reactive cosmic tint (shader `uMoodTint` + bloom shift)
- Smooth mood lerp per chapter: story, capabilities, work, impact, contact
- Animated chapter dividers (draw-in line, glow, nodes)
- Section-tinted jump-line accents via `body[data-section]`
- Subtle parallax on chapter content + story frame

## Smooth scroll

- Lenis on desktop pointer devices — lerp 0.08, GSAP ticker sync
- `ScrollTrigger.update` on Lenis scroll; `lagSmoothing(0)` for pinned scrub sync
- Pauses when case study panel open; nested panel scroll via `data-lenis-prevent`
- Native scroll on touch / reduced-motion

## Rejected (do not re-add)

- Noisy purple shaders, grain, smoke video
- Heavy vignette / dark side borders
- Random 3D torus knot
- Jumping line animations on work cards