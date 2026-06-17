import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/impact-monument.css";
import { prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    id: "projects",
    value: 48,
    suffix: "",
    label: "Projects shipped",
    mood: { tint: "#5a9a72", strength: 0.4, bloom: 1.12, cameraZ: 21.4 },
    tone: "#6ec49a",
  },
  {
    id: "awards",
    value: 12,
    suffix: "",
    label: "Design awards",
    mood: { tint: "#c9a84a", strength: 0.38, bloom: 1.1, cameraZ: 21.5 },
    tone: "#e8c86a",
  },
  {
    id: "years",
    value: 8,
    suffix: "",
    label: "Years crafting",
    mood: { tint: "#6b8fd4", strength: 0.4, bloom: 1.12, cameraZ: 21.4 },
    tone: "#8ab4ff",
  },
  {
    id: "craft",
    value: 100,
    suffix: "%",
    label: "Craft obsession",
    mood: { tint: "#9a72c8", strength: 0.42, bloom: 1.14, cameraZ: 21.3 },
    tone: "#c8a0ff",
  },
];

function buildMonumentMarkup() {
  const root = document.getElementById("impactMonument");
  if (!root) return null;

  const slides = STATS.map((stat, i) => `
    <article class="impact-monument-slide impact-monument-slide--${stat.id}" data-stat-index="${i}" style="--tone: ${stat.tone}">
      <div class="impact-monument-sky" aria-hidden="true"></div>
      <div class="impact-monument-ring" aria-hidden="true"></div>
      <div class="impact-monument-core">
        <p class="impact-monument-num" aria-live="off">
          <span class="impact-monument-val">0</span><span class="impact-monument-suffix">${stat.suffix}</span>
        </p>
        <p class="impact-monument-label">${stat.label}</p>
      </div>
    </article>
  `).join("");

  const dots = STATS.map((_, i) => `<span class="impact-monument-dot" data-dot="${i}"></span>`).join("");

  root.innerHTML = `
    <div class="impact-monument-pin">
      <div class="impact-monument-stage">
        <div class="impact-monument-hud">
          <span class="impact-monument-counter" id="impactMonumentCounter">01 / 04</span>
          <span class="impact-monument-hint">Scroll the monument</span>
        </div>
        <div class="impact-monument-slides">${slides}</div>
        <div class="impact-monument-progress" aria-hidden="true">${dots}</div>
      </div>
    </div>
  `;

  return root;
}

export function initImpactMonument({ cosmic = null } = {}) {
  if (prefersReducedMotion()) {
    document.getElementById("impactMonument")?.remove();
    return;
  }

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const root = buildMonumentMarkup();
  if (!root) return;

  const pin = root.querySelector(".impact-monument-pin");
  const stage = root.querySelector(".impact-monument-stage");
  const slides = gsap.utils.toArray(".impact-monument-slide", root);
  const dots = gsap.utils.toArray(".impact-monument-dot", root);
  const counterHud = root.querySelector("#impactMonumentCounter");
  const impactChapter = document.getElementById("impact");

  if (!slides.length) return;

  const counters = STATS.map(() => ({ val: 0 }));
  let activeIndex = -1;

  function syncStat(index) {
    if (index === activeIndex) return;
    activeIndex = index;

    impactChapter?.classList.toggle("is-monument", index >= 0);
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    if (counterHud) counterHud.textContent = `0${index + 1} / 04`;
    root.querySelector(".impact-monument-progress")?.style.setProperty("--tone", STATS[index]?.tone || "#a8b4d4");

    const mood = STATS[index]?.mood;
    if (mood && cosmic?.setSectionMood) cosmic.setSectionMood(mood);
  }

  if (isMobile) {
    root.classList.add("impact-monument--stacked");
    root.querySelector(".impact-monument-hud")?.remove();
    root.querySelector(".impact-monument-progress")?.remove();

    slides.forEach((slide, i) => {
      const valEl = slide.querySelector(".impact-monument-val");
      if (valEl) valEl.textContent = String(STATS[i].value);
      gsap.set(slide, { autoAlpha: 1, scale: 1 });
      gsap.set(slide.querySelector(".impact-monument-sky"), { opacity: 0.55 });
      gsap.set(slide.querySelector(".impact-monument-ring"), { scale: 1, opacity: 0.5 });
    });
    return;
  }

  gsap.set(slides, { autoAlpha: 0, scale: 0.78, y: 40 });
  gsap.set(slides[0], { autoAlpha: 1, scale: 1, y: 0 });
  slides.forEach((slide) => {
    gsap.set(slide.querySelector(".impact-monument-sky"), { opacity: 0 });
    gsap.set(slide.querySelector(".impact-monument-ring"), { scale: 0.6, opacity: 0 });
  });
  gsap.set(dots[0], { className: "impact-monument-dot is-active" });

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.25,
      pin: stage,
      anticipatePin: 1,
      onEnter: () => impactChapter?.classList.add("is-monument"),
      onLeave: () => impactChapter?.classList.remove("is-monument"),
      onEnterBack: () => impactChapter?.classList.add("is-monument"),
      onLeaveBack: () => impactChapter?.classList.remove("is-monument"),
      onUpdate: (self) => {
        const index = Math.min(STATS.length - 1, Math.floor(self.progress * STATS.length));
        syncStat(index);
      },
    },
  });

  STATS.forEach((stat, i) => {
    const slide = slides[i];
    const valEl = slide.querySelector(".impact-monument-val");
    const sky = slide.querySelector(".impact-monument-sky");
    const ring = slide.querySelector(".impact-monument-ring");
    const counter = counters[i];
    const start = i * ACT;

    if (i > 0) {
      tl.to(
        slides[i - 1],
        { autoAlpha: 0, scale: 1.05, y: -30, duration: ACT * 0.32, ease: "power1.in" },
        start
      );
      tl.to(slides[i - 1].querySelector(".impact-monument-sky"), { opacity: 0, duration: ACT * 0.28, ease: "none" }, start);
      tl.to(
        slides[i - 1].querySelector(".impact-monument-ring"),
        { scale: 1.2, opacity: 0, duration: ACT * 0.28, ease: "none" },
        start
      );
      tl.fromTo(
        slide,
        { autoAlpha: 0, scale: 0.78, y: 50 },
        { autoAlpha: 1, scale: 1, y: 0, duration: ACT * 0.42, ease: "power1.out" },
        start + ACT * 0.08
      );
    }

    tl.to(sky, { opacity: 0.62, duration: ACT * 0.38, ease: "none" }, start + ACT * 0.05);
    tl.to(ring, { scale: 1, opacity: 0.55, duration: ACT * 0.45, ease: "power1.out" }, start + ACT * 0.08);

    tl.fromTo(
      counter,
      { val: 0 },
      {
        val: stat.value,
        duration: ACT * 0.48,
        ease: "power1.out",
        onUpdate: () => {
          if (valEl) valEl.textContent = String(Math.round(counter.val));
        },
      },
      start + ACT * 0.12
    );
  });

  syncStat(0);
}