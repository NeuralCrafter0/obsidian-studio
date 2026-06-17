import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/capabilities-engine.css";
import { prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    id: "sapphire",
    icon: "✦",
    title: "Immersive Web",
    desc: "Shader fields, particle systems, and spatial UI that pull visitors into your brand universe.",
    chip: "WebGL · Three.js",
    tone: "#5f8fd4",
    mood: { tint: "#3d8fd4", strength: 0.4, bloom: 1.14, cameraZ: 21.3 },
    beam: { x2: 200, y2: 52 },
  },
  {
    id: "copper",
    icon: "◎",
    title: "Motion & Physics",
    desc: "Scroll-driven narratives, spring physics, and micro-interactions that feel alive — never decorative.",
    chip: "GSAP · ScrollTrigger",
    tone: "#c47a5a",
    mood: { tint: "#c47a5a", strength: 0.38, bloom: 1.12, cameraZ: 21.4 },
    beam: { x2: 348, y2: 200 },
  },
  {
    id: "rose",
    icon: "◇",
    title: "Visual Effects",
    desc: "Bloom, depth, glassmorphism, and cinematic pacing tuned for clarity — stunning without the noise.",
    chip: "Post FX · Design",
    tone: "#c47da8",
    mood: { tint: "#c47da8", strength: 0.38, bloom: 1.12, cameraZ: 21.4 },
    beam: { x2: 200, y2: 348 },
  },
  {
    id: "sage",
    icon: "→",
    title: "Brand Story",
    desc: "Chapter-based journeys that unfold as you scroll — every section a beat in a larger narrative.",
    chip: "Strategy · Copy",
    tone: "#5a9a72",
    mood: { tint: "#5a9a72", strength: 0.38, bloom: 1.1, cameraZ: 21.5 },
    beam: { x2: 52, y2: 200 },
  },
];

function buildEngineMarkup() {
  const root = document.getElementById("capEngine");
  if (!root) return null;

  const beams = CAPABILITIES.map(
    (cap, i) =>
      `<line class="cap-engine-beam" data-beam="${i}" x1="200" y1="200" x2="${cap.beam.x2}" y2="${cap.beam.y2}" />`
  ).join("");

  const nodes = CAPABILITIES.map(
    (cap, i) => `
    <div class="cap-engine-node cap-engine-node--${cap.id}" data-node="${i}" style="--tone: ${cap.tone}">
      <span class="cap-engine-node-icon">${cap.icon}</span>
      <span class="cap-engine-node-label">${cap.title.split(" ")[0]}</span>
    </div>
  `
  ).join("");

  const panels = CAPABILITIES.map(
    (cap, i) => `
    <article class="cap-engine-panel cap-engine-panel--${cap.id}" data-panel="${i}" style="--tone: ${cap.tone}">
      <span class="cap-engine-panel-icon">${cap.icon}</span>
      <h3 class="cap-engine-panel-title">${cap.title}</h3>
      <p class="cap-engine-panel-desc">${cap.desc}</p>
      <span class="cap-engine-panel-chip">${cap.chip}</span>
    </article>
  `
  ).join("");

  const dots = CAPABILITIES.map((_, i) => `<span class="cap-engine-dot" data-dot="${i}"></span>`).join("");

  root.innerHTML = `
    <div class="cap-engine-pin">
      <div class="cap-engine-stage">
        <div class="cap-engine-hud">
          <span class="cap-engine-counter" id="capEngineCounter">Ignition</span>
          <span class="cap-engine-hint">Power the engine</span>
        </div>
        <div class="cap-engine-arena">
          <svg class="cap-engine-web" viewBox="0 0 400 400" aria-hidden="true">
            <circle class="cap-engine-orbit-ring" cx="200" cy="200" r="148" />
            ${beams}
          </svg>
          <div class="cap-engine-core" aria-hidden="true">
            <span class="cap-engine-core-glow"></span>
            <span class="cap-engine-core-label">Core</span>
          </div>
          <div class="cap-engine-orbit">${nodes}</div>
        </div>
        <div class="cap-engine-panels">${panels}</div>
        <div class="cap-engine-finale" aria-hidden="true">
          <p class="cap-engine-finale-title">Full stack. One studio.</p>
          <p class="cap-engine-finale-sub">Wonder · Motion · FX · Story — unified.</p>
        </div>
        <div class="cap-engine-progress" aria-hidden="true">${dots}</div>
      </div>
    </div>
  `;

  return root;
}

function prepBeams(svg) {
  if (!svg) return [];
  return gsap.utils.toArray(".cap-engine-beam", svg).map((line) => {
    const len = line.getTotalLength();
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
    return { line, len };
  });
}

export function initCapabilitiesEngine({ cosmic = null } = {}) {
  if (prefersReducedMotion()) {
    document.getElementById("capEngine")?.remove();
    return;
  }

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const root = buildEngineMarkup();
  if (!root) return;

  const pin = root.querySelector(".cap-engine-pin");
  const stage = root.querySelector(".cap-engine-stage");
  const core = root.querySelector(".cap-engine-core");
  const coreGlow = root.querySelector(".cap-engine-core-glow");
  const orbitRing = root.querySelector(".cap-engine-orbit-ring");
  const nodes = gsap.utils.toArray(".cap-engine-node", root);
  const panels = gsap.utils.toArray(".cap-engine-panel", root);
  const beams = prepBeams(root.querySelector(".cap-engine-web"));
  const dots = gsap.utils.toArray(".cap-engine-dot", root);
  const finale = root.querySelector(".cap-engine-finale");
  const counterHud = root.querySelector("#capEngineCounter");
  const capChapter = document.getElementById("capabilities");

  let activeIndex = -2;

  function syncEngine(index, label) {
    if (index === activeIndex) return;
    activeIndex = index;

    capChapter?.classList.toggle("is-engine", index >= -1);
    capChapter?.classList.toggle("is-engine-finale", index === 4);

    nodes.forEach((node, i) => node.classList.toggle("is-live", index === 4 || i === index));
    panels.forEach((panel, i) => panel.classList.toggle("is-active", i === index && index < 4));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index && index < 4));

    if (counterHud) counterHud.textContent = label;
    root.querySelector(".cap-engine-progress")?.style.setProperty(
      "--tone",
      index >= 0 && index < 4 ? CAPABILITIES[index].tone : "#a8b4d4"
    );

    if (index >= 0 && index < 4 && cosmic?.setSectionMood) {
      cosmic.setSectionMood(CAPABILITIES[index].mood);
    }
  }

  if (isMobile) {
    root.classList.add("cap-engine--compact");
  }

  gsap.set(core, { scale: 0.4, autoAlpha: 0.3 });
  gsap.set(coreGlow, { scale: 0.5, opacity: 0 });
  gsap.set(orbitRing, { opacity: 0 });
  gsap.set(nodes, { scale: 0.6, autoAlpha: 0.25 });
  gsap.set(panels, { autoAlpha: 0, y: 30 });
  gsap.set(finale, { autoAlpha: 0, y: 20 });

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.25,
      pin: stage,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.14) syncEngine(-1, "Ignition");
        else if (p < 0.36) syncEngine(0, "01 — Immersive");
        else if (p < 0.56) syncEngine(1, "02 — Motion");
        else if (p < 0.76) syncEngine(2, "03 — Visual FX");
        else if (p < 0.92) syncEngine(3, "04 — Story");
        else syncEngine(4, "Online");
      },
    },
  });

  /* Ignition */
  const ig = 0;
  tl.to(core, { scale: 1, autoAlpha: 1, duration: ACT * 0.5, ease: "power1.out" }, ig);
  tl.to(coreGlow, { scale: 1, opacity: 0.7, duration: ACT * 0.45, ease: "power1.out" }, ig + ACT * 0.05);
  tl.to(orbitRing, { opacity: 0.35, duration: ACT * 0.4, ease: "none" }, ig + ACT * 0.08);
  tl.to(nodes, { scale: 0.85, autoAlpha: 0.5, duration: ACT * 0.42, ease: "power1.out", stagger: 0.04 }, ig + ACT * 0.1);

  /* Capability beats */
  CAPABILITIES.forEach((cap, i) => {
    const start = ACT * (i + 0.55);
    const panel = panels[i];
    const node = nodes[i];
    const beam = beams[i];

    if (i > 0) {
      tl.to(panels[i - 1], { autoAlpha: 0, y: -20, duration: ACT * 0.22, ease: "power1.in" }, start);
      tl.to(nodes[i - 1], { scale: 0.85, autoAlpha: 0.45, duration: ACT * 0.22, ease: "none" }, start);
      if (beams[i - 1]) {
        tl.to(beams[i - 1].line, { strokeDashoffset: beams[i - 1].len, duration: ACT * 0.2, ease: "none" }, start);
      }
    }

    tl.to(node, { scale: 1.2, autoAlpha: 1, duration: ACT * 0.35, ease: "power1.out" }, start + ACT * 0.05);
    if (beam) {
      tl.to(beam.line, { strokeDashoffset: 0, duration: ACT * 0.38, ease: "power1.out" }, start + ACT * 0.08);
    }
    tl.fromTo(
      panel,
      { autoAlpha: 0, y: 36 },
      { autoAlpha: 1, y: 0, duration: ACT * 0.38, ease: "power1.out" },
      start + ACT * 0.1
    );
    tl.to(coreGlow, { scale: 1.15, opacity: 0.85, duration: ACT * 0.25, ease: "sine.inOut" }, start + ACT * 0.15);
    tl.to(coreGlow, { scale: 1, opacity: 0.7, duration: ACT * 0.2, ease: "sine.inOut" }, start + ACT * 0.38);
  });

  /* Finale — all systems online */
  const fin = ACT * 4.65;
  tl.to(panels[3], { autoAlpha: 0, y: -20, duration: ACT * 0.22, ease: "power1.in" }, fin);
  tl.to(nodes, { scale: 1, autoAlpha: 1, duration: ACT * 0.35, ease: "power1.out", stagger: 0.05 }, fin + ACT * 0.05);
  beams.forEach((beam, i) => {
    tl.to(beam.line, { strokeDashoffset: 0, duration: ACT * 0.3, ease: "power1.out" }, fin + ACT * 0.08 + i * 0.04);
  });
  tl.to(core, { scale: 1.12, duration: ACT * 0.35, ease: "power1.out" }, fin + ACT * 0.1);
  tl.to(coreGlow, { scale: 1.35, opacity: 1, duration: ACT * 0.4, ease: "power1.out" }, fin + ACT * 0.1);
  tl.to(orbitRing, { opacity: 0.55, duration: ACT * 0.35, ease: "none" }, fin + ACT * 0.1);
  tl.fromTo(finale, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: ACT * 0.4, ease: "power1.out" }, fin + ACT * 0.18);

  syncEngine(-1, "Ignition");
}