import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/hero-descent.css";
import { prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  {
    id: "descend",
    word: "Descend",
    label: "01 — Descend",
    tone: "#8ab4ff",
    mood: { tint: "#5a6fd4", strength: 0.14, bloom: 1.08, cameraZ: 21.1 },
  },
  {
    id: "through",
    word: "Through",
    label: "02 — Through",
    tone: "#a88cff",
    mood: { tint: "#7a66cc", strength: 0.26, bloom: 1.14, cameraZ: 20.0 },
  },
  {
    id: "wonder",
    word: "Wonder",
    label: "03 — Wonder",
    tone: "#c8a0ff",
    mood: { tint: "#8866ff", strength: 0.38, bloom: 1.2, cameraZ: 18.6 },
  },
];

const RING_COUNT = 6;
const STREAK_COUNT = 18;

function buildDescentMarkup() {
  const root = document.getElementById("heroDescent");
  if (!root) return null;

  const rings = Array.from({ length: RING_COUNT }, (_, i) => {
    const size = 28 + i * 14;
    return `<span class="hero-descent-ring" data-ring="${i}" style="--ring-size: ${size}vmax"></span>`;
  }).join("");

  const streaks = Array.from({ length: STREAK_COUNT }, (_, i) => {
    const angle = (360 / STREAK_COUNT) * i;
    return `
      <span class="hero-descent-streak-wrap" data-streak="${i}" style="--streak-angle: ${angle}deg">
        <span class="hero-descent-streak"></span>
      </span>
    `;
  }).join("");

  const words = BEATS.map(
    (beat, i) => `
    <p class="hero-descent-word hero-descent-word--${beat.id}" data-word="${i}" style="--tone: ${beat.tone}">
      ${beat.word}
    </p>
  `
  ).join("");

  const dots = BEATS.map((_, i) => `<span class="hero-descent-dot" data-dot="${i}"></span>`).join("");

  root.innerHTML = `
    <div class="hero-descent-pin">
      <div class="hero-descent-stage">
        <div class="hero-descent-hud">
          <span class="hero-descent-counter" id="heroDescentCounter">Awaken</span>
          <span class="hero-descent-hint">Descend into craft</span>
        </div>
        <div class="hero-descent-portal" aria-hidden="true">
          <div class="hero-descent-portal-glow"></div>
          <div class="hero-descent-rings">${rings}</div>
          <div class="hero-descent-streaks">${streaks}</div>
          <div class="hero-descent-vortex"></div>
        </div>
        <div class="hero-descent-words">${words}</div>
        <div class="hero-descent-release" aria-hidden="true">
          <p class="hero-descent-release-title">Story begins</p>
          <p class="hero-descent-release-sub">Scroll into philosophy</p>
          <span class="hero-descent-release-line"></span>
        </div>
        <div class="hero-descent-progress" aria-hidden="true">${dots}</div>
      </div>
    </div>
  `;

  return root;
}

export function initHeroDescent({ cosmic = null } = {}) {
  const hero = document.getElementById("hero");
  const enterCue = document.getElementById("enterCue");

  if (prefersReducedMotion()) {
    document.getElementById("heroDescent")?.remove();
    return;
  }

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const root = buildDescentMarkup();
  if (!root) return;

  const pin = root.querySelector(".hero-descent-pin");
  const stage = root.querySelector(".hero-descent-stage");
  const portal = root.querySelector(".hero-descent-portal");
  const portalGlow = root.querySelector(".hero-descent-portal-glow");
  const vortex = root.querySelector(".hero-descent-vortex");
  const rings = gsap.utils.toArray(".hero-descent-ring", root);
  const streaks = gsap.utils.toArray(".hero-descent-streak", root);
  const streakWraps = gsap.utils.toArray(".hero-descent-streak-wrap", root);
  const words = gsap.utils.toArray(".hero-descent-word", root);
  const dots = gsap.utils.toArray(".hero-descent-dot", root);
  const release = root.querySelector(".hero-descent-release");
  const counterHud = root.querySelector("#heroDescentCounter");

  let activeIndex = -2;

  function syncBeat(index, label) {
    if (index === activeIndex) return;
    activeIndex = index;

    document.body.classList.toggle("is-descent", index >= -1);
    document.body.classList.toggle("is-descent-release", index >= 3);

    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index && index < 3));
    root.querySelector(".hero-descent-progress")?.style.setProperty(
      "--tone",
      index >= 0 && index < 3 ? BEATS[index].tone : "#a8b4d4"
    );

    if (counterHud) counterHud.textContent = label;

    if (index >= 0 && index < 3 && cosmic?.setSectionMood) {
      cosmic.setSectionMood(BEATS[index].mood);
    } else if (index >= 3 && cosmic?.setSectionMood) {
      cosmic.setSectionMood({ tint: "#8a9cb8", strength: 0.18, bloom: 1.04, cameraZ: 21.5 });
    } else if (index === -1 && cosmic?.setSectionMood) {
      cosmic.setSectionMood({ tint: "#6b7fd4", strength: 0, bloom: 1.05, cameraZ: 22 });
    }
  }

  if (isMobile) {
    root.classList.add("hero-descent--compact");
    root.querySelector(".hero-descent-hud")?.remove();
    root.querySelector(".hero-descent-progress")?.remove();
    root.querySelector(".hero-descent-release")?.remove();

    gsap.to(hero, {
      opacity: 0,
      scale: 0.94,
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: "35% top",
        scrub: 0.6,
      },
    });

    gsap.to(enterCue, {
      opacity: 0,
      y: -20,
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "8% top",
        end: "28% top",
        scrub: 0.4,
      },
    });

    gsap.set([portal, portalGlow, vortex], { autoAlpha: 0.5 });
    gsap.set(rings, { scale: 0.85, opacity: 0.35 });
    gsap.set(words, { autoAlpha: 0, y: 40, scale: 0.92 });

    const compactTl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    BEATS.forEach((beat, i) => {
      const start = i * 0.9;
      if (i > 0) {
        compactTl.to(words[i - 1], { autoAlpha: 0, y: -30, scale: 1.04, duration: 0.28, ease: "power1.in" }, start);
      }
      compactTl.fromTo(
        words[i],
        { autoAlpha: 0, y: 50, scale: 0.88 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "power1.out" },
        start + 0.08
      );
      compactTl.to(portal, { rotation: (i + 1) * 18, duration: 0.45, ease: "none" }, start);
    });

    return;
  }

  gsap.set(portal, { scale: 0.35, autoAlpha: 0, rotation: 0 });
  gsap.set(portalGlow, { scale: 0.4, opacity: 0 });
  gsap.set(vortex, { scale: 0.2, opacity: 0 });
  gsap.set(rings, { scale: 0.5, opacity: 0 });
  gsap.set(streaks, { scaleX: 0 });
  gsap.set(streakWraps, { opacity: 0 });
  gsap.set(words, { autoAlpha: 0, y: 80, scale: 0.82 });
  gsap.set(release, { autoAlpha: 0, y: 30 });

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
      pin: stage,
      anticipatePin: 1,
      onEnter: () => document.body.classList.add("is-descent"),
      onLeave: () => {
        document.body.classList.remove("is-descent");
        document.body.classList.remove("is-descent-release");
      },
      onEnterBack: () => document.body.classList.add("is-descent"),
      onLeaveBack: () => {
        document.body.classList.remove("is-descent");
        document.body.classList.remove("is-descent-release");
        if (cosmic?.setSectionMood) {
          cosmic.setSectionMood({ tint: "#6b7fd4", strength: 0, bloom: 1.05, cameraZ: 22 });
        }
      },
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.14) syncBeat(-1, "Awaken");
        else if (p < 0.36) syncBeat(0, "01 — Descend");
        else if (p < 0.58) syncBeat(1, "02 — Through");
        else if (p < 0.8) syncBeat(2, "03 — Wonder");
        else syncBeat(3, "Enter");
      },
    },
  });

  /* Awaken — portal ignites behind hero */
  const aw = 0;
  tl.to(portal, { scale: 0.65, autoAlpha: 1, duration: ACT * 0.45, ease: "power1.out" }, aw);
  tl.to(portalGlow, { scale: 0.9, opacity: 0.55, duration: ACT * 0.42, ease: "power1.out" }, aw + ACT * 0.05);
  tl.to(vortex, { scale: 0.55, opacity: 0.4, duration: ACT * 0.4, ease: "power1.out" }, aw + ACT * 0.06);
  tl.to(rings, { scale: 0.75, opacity: 0.4, duration: ACT * 0.42, ease: "power1.out", stagger: 0.03 }, aw + ACT * 0.08);
  tl.to(streakWraps, { opacity: 0.35, duration: ACT * 0.32, ease: "power1.out", stagger: 0.015 }, aw + ACT * 0.1);
  tl.to(streaks, { scaleX: 0.6, duration: ACT * 0.38, ease: "power1.out", stagger: 0.015 }, aw + ACT * 0.1);

  if (hero) {
    tl.to(hero, { opacity: 0, scale: 0.9, duration: ACT * 0.55, ease: "power1.in" }, aw + ACT * 0.35);
  }
  if (enterCue) {
    tl.to(enterCue, { opacity: 0, y: -24, duration: ACT * 0.3, ease: "none" }, aw + ACT * 0.2);
  }

  /* Word beats */
  BEATS.forEach((beat, i) => {
    const start = ACT * (i + 0.85);
    const word = words[i];

    if (i > 0) {
      tl.to(words[i - 1], { autoAlpha: 0, y: -50, scale: 1.06, duration: ACT * 0.28, ease: "power1.in" }, start);
    }

    tl.to(portal, { scale: 0.75 + i * 0.12, rotation: (i + 1) * 22, duration: ACT * 0.5, ease: "none" }, start);
    tl.to(portalGlow, { scale: 1 + i * 0.15, opacity: 0.5 + i * 0.12, duration: ACT * 0.45, ease: "none" }, start);
    tl.to(vortex, { scale: 0.65 + i * 0.18, opacity: 0.45 + i * 0.1, duration: ACT * 0.42, ease: "none" }, start);
    tl.to(rings, { scale: 0.9 + i * 0.08, opacity: 0.45 + i * 0.08, duration: ACT * 0.4, ease: "none", stagger: 0.02 }, start);
    tl.to(streakWraps, { opacity: 0.4 + i * 0.1, duration: ACT * 0.32, ease: "none" }, start);
    tl.to(streaks, { scaleX: 0.85 + i * 0.12, duration: ACT * 0.38, ease: "none" }, start);

    tl.fromTo(
      word,
      { autoAlpha: 0, y: 70, scale: 0.78 },
      { autoAlpha: 1, y: 0, scale: 1, duration: ACT * 0.42, ease: "power1.out" },
      start + ACT * 0.08
    );
  });

  /* Release — portal opens, hand off to story */
  const rel = ACT * 3.75;
  tl.to(words[2], { autoAlpha: 0, y: -40, scale: 1.08, duration: ACT * 0.28, ease: "power1.in" }, rel);
  tl.to(portal, { scale: 1.35, rotation: 95, duration: ACT * 0.55, ease: "power1.inOut" }, rel);
  tl.to(portalGlow, { scale: 1.6, opacity: 0.75, duration: ACT * 0.5, ease: "power1.out" }, rel + ACT * 0.05);
  tl.to(vortex, { scale: 1.4, opacity: 0.65, duration: ACT * 0.48, ease: "power1.out" }, rel + ACT * 0.05);
  tl.to(rings, { scale: 1.25, opacity: 0.65, duration: ACT * 0.45, ease: "power1.out", stagger: 0.025 }, rel + ACT * 0.06);
  tl.to(streakWraps, { opacity: 0.55, duration: ACT * 0.35, ease: "power1.out" }, rel + ACT * 0.08);
  tl.to(streaks, { scaleX: 1.2, duration: ACT * 0.4, ease: "power1.out" }, rel + ACT * 0.08);
  tl.fromTo(
    release,
    { autoAlpha: 0, y: 36 },
    { autoAlpha: 1, y: 0, duration: ACT * 0.42, ease: "power1.out" },
    rel + ACT * 0.18
  );
  tl.to([portal, portalGlow, vortex, release], { autoAlpha: 0, duration: ACT * 0.35, ease: "power1.in" }, rel + ACT * 0.65);

  syncBeat(-1, "Awaken");
}