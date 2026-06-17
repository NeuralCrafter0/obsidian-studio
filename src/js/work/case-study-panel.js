import gsap from "gsap";
import "../../styles/case-study.css";
import { CASE_STUDIES } from "./case-studies.js";
import { getWorkVisual, getWorkGallery } from "./work-visuals.js";
import { stopSmoothScroll, startSmoothScroll } from "../scroll/smooth-scroll.js";

function buildPanelMarkup() {
  const overlay = document.createElement("div");
  overlay.className = "case-overlay";
  overlay.id = "caseOverlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="case-backdrop" data-case-close></div>
    <aside class="case-panel" id="casePanel" role="dialog" aria-modal="true" aria-labelledby="casePanelTitle" data-lenis-prevent>
      <button class="case-close" type="button" aria-label="Close case study" data-case-close>×</button>
      <div class="case-panel-visual" id="casePanelVisual">
        <span class="case-panel-index" id="casePanelIndex"></span>
        <div class="case-panel-mock" id="casePanelMock"></div>
      </div>
      <div class="case-panel-body">
        <p class="case-panel-tag" id="casePanelTag"></p>
        <h3 class="case-panel-title" id="casePanelTitle"></h3>
        <p class="case-panel-summary" id="casePanelSummary"></p>
        <div class="case-panel-meta" id="casePanelMeta"></div>
        <div class="case-panel-stack" id="casePanelStack"></div>
        <div class="case-panel-gallery" id="casePanelGallery"></div>
        <div class="case-beats" id="casePanelBeats"></div>
        <div class="case-highlight" id="casePanelHighlight">
          <p class="case-highlight-value" id="caseHighlightValue"></p>
          <p class="case-highlight-label" id="caseHighlightLabel"></p>
        </div>
      </div>
    </aside>
  `;
  document.body.appendChild(overlay);
  return overlay;
}

function populatePanel(data) {
  const panel = document.getElementById("casePanel");
  panel.className = `case-panel case-panel--${data.id}`;

  document.getElementById("casePanelIndex").textContent = data.index;
  document.getElementById("casePanelMock").innerHTML = getWorkVisual(data.id, "panel");
  document.getElementById("casePanelTag").textContent = data.tag;
  document.getElementById("casePanelTitle").textContent = data.title;
  document.getElementById("casePanelSummary").textContent = data.summary;

  const meta = document.getElementById("casePanelMeta");
  meta.innerHTML = `
    <span class="case-meta-pill case-meta-pill--tone">${data.year}</span>
    <span class="case-meta-pill">${data.role}</span>
  `;

  const stack = document.getElementById("casePanelStack");
  stack.innerHTML = data.stack
    .map((s) => `<span class="case-stack-chip">${s}</span>`)
    .join("");

  const gallery = document.getElementById("casePanelGallery");
  const screens = getWorkGallery(data.id);
  gallery.innerHTML = screens
    .map(
      (s) => `
      <div class="case-gallery-item">
        ${s.html}
        <span class="case-gallery-label">${s.label}</span>
      </div>
    `
    )
    .join("");

  const beats = document.getElementById("casePanelBeats");
  beats.innerHTML = data.beats
    .map(
      (b) => `
      <article class="case-beat">
        <p class="case-beat-label">${b.label}</p>
        <p class="case-beat-text">${b.text}</p>
      </article>
    `
    )
    .join("");

  document.getElementById("caseHighlightValue").textContent = data.highlight.value;
  document.getElementById("caseHighlightLabel").textContent = data.highlight.label;
}

export function initCaseStudyPanel() {
  const overlay = buildPanelMarkup();
  const backdrop = overlay.querySelector(".case-backdrop");
  const panel = overlay.querySelector(".case-panel");
  let isOpen = false;
  let closeTween = null;

  const isMobile = () => window.matchMedia("(max-width: 640px)").matches;

  function open(id) {
    const data = CASE_STUDIES[id];
    if (!data || isOpen) return;

    isOpen = true;
    stopSmoothScroll();
    populatePanel(data);
    overlay.classList.add("is-active");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("case-open");

    closeTween?.kill();
    const fromPanel = isMobile() ? { y: "100%" } : { x: "100%" };
    const toPanel = isMobile() ? { y: 0 } : { x: 0 };

    gsap.set(panel, fromPanel);
    gsap.set(backdrop, { opacity: 0 });

    gsap
      .timeline()
      .to(backdrop, { opacity: 1, duration: 0.38, ease: "power2.out" })
      .to(panel, { ...toPanel, duration: 0.52, ease: "power3.out" }, "-=0.28")
      .from(
        ".case-beat, .case-highlight, .case-panel-meta, .case-panel-stack, .case-gallery-item",
        { y: 20, opacity: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" },
        "-=0.22"
      );

    panel.querySelector(".case-close")?.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;

    const toPanel = isMobile() ? { y: "100%" } : { x: "100%" };

    closeTween = gsap
      .timeline({
        onComplete: () => {
          overlay.classList.remove("is-active");
          overlay.setAttribute("aria-hidden", "true");
          document.body.classList.remove("case-open");
          startSmoothScroll();
        },
      })
      .to(panel, { ...toPanel, duration: 0.42, ease: "power3.in" })
      .to(backdrop, { opacity: 0, duration: 0.32, ease: "power2.in" }, "-=0.22");
  }

  overlay.querySelectorAll("[data-case-close]").forEach((el) => {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) close();
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".work-cinema-cta[data-case-id]");
    if (!trigger) return;
    open(trigger.dataset.caseId);
  });
}