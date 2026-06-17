const MERIDIAN_CARD = `
<div class="proj-frame proj-frame--meridian" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">meridian.capital</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-meridian-nav">
      <span class="proj-meridian-logo">M</span>
      <span class="proj-meridian-pill">Live markets</span>
    </div>
    <div class="proj-meridian-grid">
      <div class="proj-meridian-chart">
        <svg viewBox="0 0 200 72" preserveAspectRatio="none">
          <defs>
            <linearGradient id="meridianFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(95,143,212,0.45)"/>
              <stop offset="100%" stop-color="rgba(95,143,212,0)"/>
            </linearGradient>
          </defs>
          <path d="M0,58 C30,52 45,38 70,42 S110,18 140,28 S175,8 200,14 L200,72 L0,72 Z" fill="url(#meridianFill)"/>
          <path d="M0,58 C30,52 45,38 70,42 S110,18 140,28 S175,8 200,14" fill="none" stroke="rgba(140,180,255,0.9)" stroke-width="1.8"/>
        </svg>
        <div class="proj-meridian-particles">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="proj-meridian-stats">
        <div class="proj-stat-card"><span class="proj-stat-val">+12.4%</span><span class="proj-stat-lbl">AUM</span></div>
        <div class="proj-stat-card"><span class="proj-stat-val">$2.8B</span><span class="proj-stat-lbl">Volume</span></div>
      </div>
    </div>
  </div>
</div>`;

const MERIDIAN_PANEL = `
<div class="proj-frame proj-frame--meridian proj-frame--panel" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">meridian.capital/launch</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-meridian-hero">
      <p class="proj-meridian-headline">Capital that moves<br/>with conviction.</p>
      <div class="proj-meridian-chart proj-meridian-chart--lg">
        <svg viewBox="0 0 320 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="meridianFillLg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(95,143,212,0.5)"/>
              <stop offset="100%" stop-color="rgba(95,143,212,0)"/>
            </linearGradient>
          </defs>
          <path d="M0,78 C40,70 80,42 120,48 S200,22 260,32 S300,12 320,18 L320,100 L0,100 Z" fill="url(#meridianFillLg)"/>
          <path d="M0,78 C40,70 80,42 120,48 S200,22 260,32 S300,12 320,18" fill="none" stroke="rgba(160,200,255,0.95)" stroke-width="2"/>
        </svg>
      </div>
      <div class="proj-meridian-row">
        <div class="proj-glass-tile"><span>Portfolio</span><strong>+18.2%</strong></div>
        <div class="proj-glass-tile"><span>Risk score</span><strong>Low</strong></div>
        <div class="proj-glass-tile"><span>Clients</span><strong>2,400+</strong></div>
      </div>
    </div>
  </div>
</div>`;

const ECLAT_CARD = `
<div class="proj-frame proj-frame--eclat" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">maison-eclat.com</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-eclat-layout">
      <div class="proj-eclat-visual">
        <div class="proj-eclat-swatch"></div>
        <div class="proj-eclat-shine"></div>
      </div>
      <div class="proj-eclat-copy">
        <span class="proj-eclat-season">SS / 24</span>
        <span class="proj-eclat-name">Éclat Nocturne</span>
        <span class="proj-eclat-price">€ 2,480</span>
      </div>
    </div>
  </div>
</div>`;

const ECLAT_PANEL = `
<div class="proj-frame proj-frame--eclat proj-frame--panel" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">maison-eclat.com/collection</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-eclat-editorial">
      <div class="proj-eclat-hero-img">
        <div class="proj-eclat-gradient"></div>
        <p class="proj-eclat-quote">Crafted for<br/>the night.</p>
      </div>
      <div class="proj-eclat-products">
        <div class="proj-eclat-product"><span></span><em>No. 07</em></div>
        <div class="proj-eclat-product"><span></span><em>No. 12</em></div>
        <div class="proj-eclat-product"><span></span><em>No. 19</em></div>
      </div>
    </div>
  </div>
</div>`;

const ORBIT_CARD = `
<div class="proj-frame proj-frame--orbit" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">orbit.dev</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-orbit-layout">
      <div class="proj-orbit-sidebar">
        <span class="proj-orbit-nav-item is-active"></span>
        <span class="proj-orbit-nav-item"></span>
        <span class="proj-orbit-nav-item"></span>
        <span class="proj-orbit-nav-item"></span>
      </div>
      <div class="proj-orbit-main">
        <div class="proj-orbit-viz">
          <div class="proj-orbit-ring proj-orbit-ring--1"></div>
          <div class="proj-orbit-ring proj-orbit-ring--2"></div>
          <div class="proj-orbit-core"></div>
        </div>
        <div class="proj-orbit-metrics">
          <div class="proj-orbit-metric"><strong>94%</strong><span>Retention</span></div>
          <div class="proj-orbit-metric"><strong>1.2M</strong><span>Events</span></div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const ORBIT_PANEL = `
<div class="proj-frame proj-frame--orbit proj-frame--panel" aria-hidden="true">
  <div class="proj-frame-chrome">
    <span class="proj-dot"></span><span class="proj-dot"></span><span class="proj-dot"></span>
    <span class="proj-frame-url">orbit.dev/platform</span>
  </div>
  <div class="proj-frame-screen">
    <div class="proj-orbit-dashboard">
      <div class="proj-orbit-header">
        <span>Analytics overview</span>
        <span class="proj-orbit-live">● Live</span>
      </div>
      <div class="proj-orbit-viz proj-orbit-viz--lg">
        <div class="proj-orbit-ring proj-orbit-ring--1"></div>
        <div class="proj-orbit-ring proj-orbit-ring--2"></div>
        <div class="proj-orbit-ring proj-orbit-ring--3"></div>
        <div class="proj-orbit-core"></div>
        <div class="proj-orbit-node proj-orbit-node--1"></div>
        <div class="proj-orbit-node proj-orbit-node--2"></div>
      </div>
      <div class="proj-orbit-bars">
        <span style="--h:72%"></span><span style="--h:48%"></span><span style="--h:88%"></span>
        <span style="--h:56%"></span><span style="--h:64%"></span><span style="--h:40%"></span>
      </div>
    </div>
  </div>
</div>`;

const GALLERY = {
  meridian: [
    { label: "Pinned scroll", html: `<div class="proj-thumb proj-thumb--meridian"><div class="proj-thumb-scroll"><span></span><span></span><span></span></div></div>` },
    { label: "Dashboard", html: `<div class="proj-thumb proj-thumb--meridian"><div class="proj-thumb-chart"></div></div>` },
    { label: "Particles", html: `<div class="proj-thumb proj-thumb--meridian"><div class="proj-thumb-particles"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>` },
  ],
  eclat: [
    { label: "Editorial", html: `<div class="proj-thumb proj-thumb--eclat"><div class="proj-thumb-editorial"></div></div>` },
    { label: "Product card", html: `<div class="proj-thumb proj-thumb--eclat"><div class="proj-thumb-product"></div></div>` },
    { label: "Chapter reveal", html: `<div class="proj-thumb proj-thumb--eclat"><div class="proj-thumb-chapters"><span></span><span></span><span></span></div></div>` },
  ],
  orbit: [
    { label: "Data hero", html: `<div class="proj-thumb proj-thumb--orbit"><div class="proj-thumb-orbit"></div></div>` },
    { label: "Capabilities", html: `<div class="proj-thumb proj-thumb--orbit"><div class="proj-thumb-caps"><span></span><span></span><span></span></div></div>` },
    { label: "Metrics", html: `<div class="proj-thumb proj-thumb--orbit"><div class="proj-thumb-metrics"><b>28%</b><small>lift</small></div></div>` },
  ],
};

const VISUALS = {
  meridian: { card: MERIDIAN_CARD, panel: MERIDIAN_PANEL },
  eclat: { card: ECLAT_CARD, panel: ECLAT_PANEL },
  orbit: { card: ORBIT_CARD, panel: ORBIT_PANEL },
};

export function getWorkVisual(id, variant = "card") {
  return VISUALS[id]?.[variant] || "";
}

export function getWorkVisualUnique(id, variant = "panel", suffix = "a") {
  const html = getWorkVisual(id, variant);
  if (!html) return "";
  return html
    .replace(/\bid="([^"]+)"/g, `id="$1-${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1-${suffix})`);
}

export function getWorkGallery(id) {
  return GALLERY[id] || [];
}

export function hydrateWorkCards() {
  document.querySelectorAll(".work-visual-mock[data-visual]").forEach((el) => {
    const html = getWorkVisual(el.dataset.visual, "card");
    if (html) el.innerHTML = html;
  });
}