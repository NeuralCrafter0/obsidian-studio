import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/work-cinema.css";
import { CASE_STUDIES } from "../work/case-studies.js";
import { getWorkVisualUnique, getWorkGallery } from "../work/work-visuals.js";
import { prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

const SLIDE_IDS = ["meridian", "eclat", "orbit"];

const SLIDE_MOODS = {
  meridian: { tint: "#5f8fd4", strength: 0.38, bloom: 1.14, cameraZ: 21.2 },
  eclat: { tint: "#c47da8", strength: 0.34, bloom: 1.1, cameraZ: 21.3 },
  orbit: { tint: "#5aada8", strength: 0.36, bloom: 1.12, cameraZ: 21.25 },
};

const GIANT_WORDS = {
  meridian: "Meridian",
  eclat: "Éclat",
  orbit: "Orbit",
};

function prepChartStroke(frame) {
  const path = frame?.querySelector(".proj-meridian-chart path[stroke]");
  if (!path) return null;
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  return { path, len };
}

function prepSlideInternals(slide, id) {
  const frame = slide.querySelector(".proj-frame");
  const prep = { frame };

  if (id === "meridian") {
    prep.chart = prepChartStroke(frame);
    prep.tiles = gsap.utils.toArray(".proj-glass-tile", slide);
    prep.headline = slide.querySelector(".proj-meridian-headline");
    gsap.set(prep.tiles, { y: 24, opacity: 0 });
    if (prep.headline) gsap.set(prep.headline, { y: 16, opacity: 0 });
  }

  if (id === "eclat") {
    prep.hero = slide.querySelector(".proj-eclat-hero-img");
    prep.gradient = slide.querySelector(".proj-eclat-gradient");
    prep.quote = slide.querySelector(".proj-eclat-quote");
    prep.products = gsap.utils.toArray(".proj-eclat-product", slide);
    if (prep.hero) gsap.set(prep.hero, { scale: 0.92, opacity: 0.4 });
    if (prep.quote) gsap.set(prep.quote, { y: 20, opacity: 0 });
    gsap.set(prep.products, { y: 28, opacity: 0, scale: 0.94 });
  }

  if (id === "orbit") {
    prep.viz = slide.querySelector(".proj-orbit-viz--lg, .proj-orbit-viz");
    prep.bars = gsap.utils.toArray(".proj-orbit-bars span", slide);
    prep.metrics = gsap.utils.toArray(".proj-orbit-metric, .proj-orbit-header", slide);
    if (prep.viz) gsap.set(prep.viz, { scale: 0.82, opacity: 0.35 });
    gsap.set(prep.bars, { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set(prep.metrics, { y: 14, opacity: 0 });
  }

  return prep;
}

function animateSlideInternals(tl, prep, id, start, ACT) {
  if (id === "meridian") {
    if (prep.chart) {
      tl.to(prep.chart.path, { strokeDashoffset: 0, duration: ACT * 0.38, ease: "power1.out" }, start + ACT * 0.14);
    }
    if (prep.headline) {
      tl.to(prep.headline, { y: 0, opacity: 1, duration: ACT * 0.28, ease: "power1.out" }, start + ACT * 0.18);
    }
    if (prep.tiles?.length) {
      tl.to(prep.tiles, { y: 0, opacity: 1, duration: ACT * 0.26, stagger: 0.05, ease: "power1.out" }, start + ACT * 0.22);
    }
  }

  if (id === "eclat") {
    if (prep.hero) {
      tl.to(prep.hero, { scale: 1, opacity: 1, duration: ACT * 0.4, ease: "power1.out" }, start + ACT * 0.12);
    }
    if (prep.quote) {
      tl.to(prep.quote, { y: 0, opacity: 1, duration: ACT * 0.3, ease: "power1.out" }, start + ACT * 0.2);
    }
    if (prep.products?.length) {
      tl.to(prep.products, { y: 0, opacity: 1, scale: 1, duration: ACT * 0.28, stagger: 0.06, ease: "power1.out" }, start + ACT * 0.26);
    }
  }

  if (id === "orbit") {
    if (prep.metrics?.length) {
      tl.to(prep.metrics, { y: 0, opacity: 1, duration: ACT * 0.28, stagger: 0.04, ease: "power1.out" }, start + ACT * 0.14);
    }
    if (prep.viz) {
      tl.to(prep.viz, { scale: 1, opacity: 1, duration: ACT * 0.38, ease: "power1.out" }, start + ACT * 0.16);
    }
    if (prep.bars?.length) {
      tl.to(prep.bars, { scaleY: 1, duration: ACT * 0.32, stagger: 0.04, ease: "power1.out" }, start + ACT * 0.24);
    }
  }
}

function buildCinemaMarkup() {
  const root = document.getElementById("workCinema");
  if (!root) return null;

  const slides = SLIDE_IDS.map((id) => {
    const data = CASE_STUDIES[id];
    const theme = data.theme.replace("work-card", "work-cinema");
    const gallery = getWorkGallery(id)
      .map(
        (item) => `
        <figure class="work-cinema-thumb">
          <div class="work-cinema-thumb-visual">${item.html}</div>
          <figcaption>${item.label}</figcaption>
        </figure>
      `
      )
      .join("");

    return `
      <article class="work-cinema-slide ${theme}" data-case-id="${id}" data-slide="${id}">
        <div class="work-cinema-sky" aria-hidden="true"></div>
        <div class="work-cinema-spotlight" aria-hidden="true"></div>
        <p class="work-cinema-giant" aria-hidden="true">${GIANT_WORDS[id]}</p>
        <div class="work-cinema-stage-grid">
          <div class="work-cinema-device-col">
            <div class="work-cinema-device">
              <div class="work-cinema-device-plate"></div>
              <div class="work-cinema-frame-wrap">
                ${getWorkVisualUnique(id, "panel", `cinema-${id}`)}
              </div>
            </div>
            <div class="work-cinema-gallery">${gallery}</div>
          </div>
          <div class="work-cinema-info">
            <span class="work-cinema-index">${data.index}</span>
            <p class="work-cinema-tag">${data.tag}</p>
            <h3 class="work-cinema-title">${data.title}</h3>
            <p class="work-cinema-summary">${data.summary}</p>
            <div class="work-cinema-highlight">
              <span class="work-cinema-highlight-val">${data.highlight.value}</span>
              <span class="work-cinema-highlight-lbl">${data.highlight.label}</span>
            </div>
            <button class="work-cinema-cta" type="button" data-case-id="${id}">
              View case study →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const dots = SLIDE_IDS.map((_, i) => `<span class="work-cinema-dot" data-dot="${i}"></span>`).join("");

  root.innerHTML = `
    <div class="work-cinema-pin">
      <div class="work-cinema-stage">
        <div class="work-cinema-hud">
          <span class="work-cinema-counter" id="workCinemaCounter">01 — Meridian</span>
          <span class="work-cinema-hint">Scroll the showcase</span>
        </div>
        <div class="work-cinema-slides">${slides}</div>
        <div class="work-cinema-progress" aria-hidden="true">${dots}</div>
      </div>
    </div>
  `;

  return root;
}

export function initWorkCinema({ cosmic = null } = {}) {
  if (prefersReducedMotion()) {
    document.getElementById("workCinema")?.remove();
    return;
  }

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const root = buildCinemaMarkup();
  if (!root) return;

  const pin = root.querySelector(".work-cinema-pin");
  const stage = root.querySelector(".work-cinema-stage");
  const slides = gsap.utils.toArray(".work-cinema-slide", root);
  const dots = gsap.utils.toArray(".work-cinema-dot", root);
  const counter = root.querySelector("#workCinemaCounter");
  const workChapter = document.getElementById("work");

  if (!slides.length) return;

  const LABELS = ["01 — Meridian", "02 — Éclat", "03 — Orbit"];
  const preps = SLIDE_IDS.map((id, i) => prepSlideInternals(slides[i], id));

  if (isMobile) {
    root.classList.add("work-cinema--compact");
  }

  slides.forEach((slide) => {
    const sky = slide.querySelector(".work-cinema-sky");
    const spotlight = slide.querySelector(".work-cinema-spotlight");
    const giant = slide.querySelector(".work-cinema-giant");
    const device = slide.querySelector(".work-cinema-device");
    const plate = slide.querySelector(".work-cinema-device-plate");
    const gallery = slide.querySelector(".work-cinema-gallery");
    const thumbs = gsap.utils.toArray(".work-cinema-thumb", slide);
    const info = slide.querySelector(".work-cinema-info");
    const infoParts = gsap.utils.toArray(
      ".work-cinema-index, .work-cinema-tag, .work-cinema-title, .work-cinema-summary, .work-cinema-highlight, .work-cinema-cta",
      slide
    );

    gsap.set(sky, { opacity: 0 });
    gsap.set(spotlight, { opacity: 0, scale: 0.8 });
    gsap.set(giant, { opacity: 0, scale: 1.12, y: 30 });
    gsap.set(device, { y: 90, scale: 0.78, rotateY: isMobile ? 0 : 14, transformOrigin: "50% 80%" });
    gsap.set(plate, { opacity: 0, scale: 0.9 });
    gsap.set(gallery, { opacity: 0, y: 24 });
    gsap.set(thumbs, { y: 20, opacity: 0, scale: 0.92 });
    gsap.set(info, { x: isMobile ? 0 : 40, y: isMobile ? 30 : 0, opacity: 0 });
    gsap.set(infoParts, { y: 16, opacity: 0 });
  });

  gsap.set(slides[0], { autoAlpha: 1 });
  gsap.set(slides.slice(1), { autoAlpha: 0 });
  gsap.set(slides[0].querySelector(".work-cinema-sky"), { opacity: 0.55 });
  gsap.set(dots[0], { className: "work-cinema-dot is-active" });

  const pinHeight = isMobile ? 360 : 480;
  pin.style.height = `${pinHeight}vh`;

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.15,
      pin: stage,
      anticipatePin: 1,
      onEnter: () => workChapter?.classList.add("is-cinema"),
      onLeave: () => workChapter?.classList.remove("is-cinema"),
      onEnterBack: () => workChapter?.classList.add("is-cinema"),
      onLeaveBack: () => workChapter?.classList.remove("is-cinema"),
      onUpdate: (self) => {
        const idx = Math.min(2, Math.floor(self.progress * 3));
        if (counter) counter.textContent = LABELS[idx];
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === idx));
        root.querySelector(".work-cinema-progress")?.style.setProperty("--tone", SLIDE_MOODS[SLIDE_IDS[idx]]?.tint || "#a8b4d4");
        const mood = SLIDE_MOODS[SLIDE_IDS[idx]];
        if (mood && cosmic?.setSectionMood) cosmic.setSectionMood(mood);
      },
    },
  });

  SLIDE_IDS.forEach((id, i) => {
    const slide = slides[i];
    const start = i * ACT;
    const sky = slide.querySelector(".work-cinema-sky");
    const spotlight = slide.querySelector(".work-cinema-spotlight");
    const giant = slide.querySelector(".work-cinema-giant");
    const device = slide.querySelector(".work-cinema-device");
    const plate = slide.querySelector(".work-cinema-device-plate");
    const gallery = slide.querySelector(".work-cinema-gallery");
    const thumbs = gsap.utils.toArray(".work-cinema-thumb", slide);
    const info = slide.querySelector(".work-cinema-info");
    const infoParts = gsap.utils.toArray(
      ".work-cinema-index, .work-cinema-tag, .work-cinema-title, .work-cinema-summary, .work-cinema-highlight, .work-cinema-cta",
      slide
    );

    if (i > 0) {
      const prev = slides[i - 1];
      tl.to(
        prev,
        { autoAlpha: 0, scale: 1.04, y: -50, duration: ACT * 0.3, ease: "power1.in" },
        start
      );
      tl.to(prev.querySelector(".work-cinema-sky"), { opacity: 0, duration: ACT * 0.26, ease: "none" }, start);
      tl.to(prev.querySelector(".work-cinema-device"), { y: -70, scale: 0.88, duration: ACT * 0.28, ease: "power1.in" }, start);

      tl.fromTo(
        slide,
        { autoAlpha: 0, scale: 0.88, y: 70 },
        { autoAlpha: 1, scale: 1, y: 0, duration: ACT * 0.42, ease: "power1.out" },
        start + ACT * 0.08
      );
    }

    tl.to(sky, { opacity: 0.62, duration: ACT * 0.36, ease: "none" }, start + ACT * 0.04);
    tl.to(spotlight, { opacity: 0.7, scale: 1, duration: ACT * 0.38, ease: "power1.out" }, start + ACT * 0.06);
    tl.fromTo(
      giant,
      { opacity: 0, scale: 1.14, y: 40 },
      { opacity: 0.22, scale: 1, y: 0, duration: ACT * 0.4, ease: "power1.out" },
      start + ACT * 0.06
    );
    tl.to(plate, { opacity: 0.55, scale: 1, duration: ACT * 0.35, ease: "power1.out" }, start + ACT * 0.1);
    tl.fromTo(
      device,
      { y: 90, scale: 0.78, rotateY: isMobile ? 0 : 14 },
      { y: 0, scale: 1, rotateY: 0, duration: ACT * 0.48, ease: "power1.out" },
      start + ACT * 0.1
    );
    tl.to(gallery, { opacity: 1, y: 0, duration: ACT * 0.32, ease: "power1.out" }, start + ACT * 0.28);
    tl.to(thumbs, { y: 0, opacity: 1, scale: 1, duration: ACT * 0.28, stagger: 0.05, ease: "power1.out" }, start + ACT * 0.3);
    tl.to(info, { x: 0, y: 0, opacity: 1, duration: ACT * 0.35, ease: "power1.out" }, start + ACT * 0.18);
    tl.to(infoParts, { y: 0, opacity: 1, duration: ACT * 0.28, stagger: 0.04, ease: "power1.out" }, start + ACT * 0.22);

    animateSlideInternals(tl, preps[i], id, start, ACT);
  });

  if (cosmic?.setSectionMood) cosmic.setSectionMood(SLIDE_MOODS.meridian);
}