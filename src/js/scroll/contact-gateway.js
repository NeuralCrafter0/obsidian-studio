import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/contact-gateway.css";
import { prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  {
    id: "ready",
    word: "Ready",
    label: "01 — Ready",
    point: "Reply within 48 hours",
    tone: "#c8a0ff",
    mood: { tint: "#7a66cc", strength: 0.42, bloom: 1.16, cameraZ: 21.2 },
  },
  {
    id: "build",
    word: "Build",
    label: "02 — Build",
    point: "Strategy call included",
    tone: "#b894ff",
    mood: { tint: "#8a72d4", strength: 0.44, bloom: 1.18, cameraZ: 21.0 },
  },
  {
    id: "launch",
    word: "Launch",
    label: "03 — Launch",
    point: "hello@obsidian.studio",
    tone: "#9ab8ff",
    mood: { tint: "#6b8fd4", strength: 0.4, bloom: 1.14, cameraZ: 21.1 },
  },
];

function buildGatewayMarkup() {
  const root = document.getElementById("contactGateway");
  if (!root) return null;

  const arms = BEATS.map(
    (beat, i) => `
    <span class="contact-gateway-arm contact-gateway-arm--${beat.id}" data-arm="${i}" style="--tone: ${beat.tone}"></span>
  `
  ).join("");

  const words = BEATS.map(
    (beat, i) => `
    <article class="contact-gateway-beat contact-gateway-beat--${beat.id}" data-beat="${i}" style="--tone: ${beat.tone}">
      <p class="contact-gateway-word">${beat.word}</p>
      <p class="contact-gateway-point">${beat.point}</p>
    </article>
  `
  ).join("");

  const dots = BEATS.map((_, i) => `<span class="contact-gateway-dot" data-dot="${i}"></span>`).join("");

  root.innerHTML = `
    <div class="contact-gateway-pin">
      <div class="contact-gateway-stage">
        <div class="contact-gateway-hud">
          <span class="contact-gateway-counter" id="contactGatewayCounter">Docking</span>
          <span class="contact-gateway-hint">Prepare to launch</span>
        </div>
        <div class="contact-gateway-dock" aria-hidden="true">
          <div class="contact-gateway-dock-glow"></div>
          <div class="contact-gateway-ring contact-gateway-ring--outer"></div>
          <div class="contact-gateway-ring contact-gateway-ring--mid"></div>
          <div class="contact-gateway-ring contact-gateway-ring--inner"></div>
          <div class="contact-gateway-arms">${arms}</div>
          <div class="contact-gateway-core">
            <span class="contact-gateway-core-pulse"></span>
          </div>
        </div>
        <div class="contact-gateway-beats">${words}</div>
        <div class="contact-gateway-release" aria-hidden="true">
          <p class="contact-gateway-release-title">Send your inquiry</p>
          <p class="contact-gateway-release-sub">The form opens below</p>
          <span class="contact-gateway-release-line"></span>
        </div>
        <div class="contact-gateway-progress" aria-hidden="true">${dots}</div>
      </div>
    </div>
  `;

  return root;
}

export function initContactGateway({ cosmic = null } = {}) {
  const contactPanel = document.getElementById("contactPanel");
  const contactChapter = document.getElementById("contact");

  if (prefersReducedMotion()) {
    document.getElementById("contactGateway")?.remove();
    return;
  }

  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const root = buildGatewayMarkup();
  if (!root) return;

  const pin = root.querySelector(".contact-gateway-pin");
  const stage = root.querySelector(".contact-gateway-stage");
  const dock = root.querySelector(".contact-gateway-dock");
  const dockGlow = root.querySelector(".contact-gateway-dock-glow");
  const rings = gsap.utils.toArray(".contact-gateway-ring", root);
  const arms = gsap.utils.toArray(".contact-gateway-arm", root);
  const core = root.querySelector(".contact-gateway-core");
  const corePulse = root.querySelector(".contact-gateway-core-pulse");
  const beats = gsap.utils.toArray(".contact-gateway-beat", root);
  const dots = gsap.utils.toArray(".contact-gateway-dot", root);
  const release = root.querySelector(".contact-gateway-release");
  const counterHud = root.querySelector("#contactGatewayCounter");

  let activeIndex = -2;

  function syncGateway(index, label) {
    if (index === activeIndex) return;
    activeIndex = index;

    contactChapter?.classList.toggle("is-gateway", index >= -1);
    contactChapter?.classList.toggle("is-gateway-release", index >= 3);

    arms.forEach((arm, i) => arm.classList.toggle("is-live", index === 4 || i === index));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index && index < 3));

    root.querySelector(".contact-gateway-progress")?.style.setProperty(
      "--tone",
      index >= 0 && index < 3 ? BEATS[index].tone : "#c8a0ff"
    );

    if (counterHud) counterHud.textContent = label;

    if (index >= 0 && index < 3 && cosmic?.setSectionMood) {
      cosmic.setSectionMood(BEATS[index].mood);
    } else if (index >= 3 && cosmic?.setSectionMood) {
      cosmic.setSectionMood({ tint: "#7a66cc", strength: 0.45, bloom: 1.2, cameraZ: 21.0 });
    } else if (index === -1 && cosmic?.setSectionMood) {
      cosmic.setSectionMood({ tint: "#5a9a72", strength: 0.28, bloom: 1.06, cameraZ: 21.6 });
    }
  }

  if (contactPanel) {
    gsap.set(contactPanel, { y: 60, opacity: 0, scale: 0.94 });
    gsap.to(contactPanel, {
      y: 0,
      opacity: 1,
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "78% bottom",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });
  }

  if (isMobile) {
    root.classList.add("contact-gateway--compact");
    root.querySelector(".contact-gateway-hud")?.remove();
    root.querySelector(".contact-gateway-progress")?.remove();
    root.querySelector(".contact-gateway-release")?.remove();

    gsap.set(dock, { scale: 0.7, autoAlpha: 0.55 });
    gsap.set(beats, { autoAlpha: 0, y: 36, scale: 0.92 });

    const compactTl = gsap.timeline({
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const index = Math.min(2, Math.floor(self.progress * 3));
          syncGateway(index, BEATS[index]?.label || "Docking");
        },
      },
    });

    BEATS.forEach((_, i) => {
      const start = i * 0.9;
      if (i > 0) {
        compactTl.to(beats[i - 1], { autoAlpha: 0, y: -24, duration: 0.28, ease: "power1.in" }, start);
        compactTl.to(arms[i - 1], { scale: 0.9, opacity: 0.35, duration: 0.25, ease: "none" }, start);
      }
      compactTl.fromTo(
        beats[i],
        { autoAlpha: 0, y: 40, scale: 0.9 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "power1.out" },
        start + 0.08
      );
      compactTl.to(arms[i], { scale: 1, opacity: 1, duration: 0.32, ease: "power1.out" }, start + 0.1);
      compactTl.to(dock, { rotation: (i + 1) * 12, duration: 0.42, ease: "none" }, start);
    });

    syncGateway(0, BEATS[0].label);
    return;
  }

  gsap.set(dock, { scale: 0.45, autoAlpha: 0, rotation: 0 });
  gsap.set(dockGlow, { scale: 0.5, opacity: 0 });
  gsap.set(rings, { scale: 0.55, opacity: 0 });
  gsap.set(arms, { scale: 0.6, opacity: 0.2 });
  gsap.set(core, { scale: 0.5, autoAlpha: 0.3 });
  gsap.set(corePulse, { scale: 0.6, opacity: 0 });
  gsap.set(beats, { autoAlpha: 0, y: 50, scale: 0.85 });
  gsap.set(release, { autoAlpha: 0, y: 28 });

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2,
      pin: stage,
      anticipatePin: 1,
      onEnter: () => contactChapter?.classList.add("is-gateway"),
      onLeave: () => {
        contactChapter?.classList.remove("is-gateway");
        contactChapter?.classList.remove("is-gateway-release");
        contactChapter?.classList.add("is-gateway-done");
      },
      onEnterBack: () => {
        contactChapter?.classList.add("is-gateway");
        contactChapter?.classList.remove("is-gateway-done");
      },
      onLeaveBack: () => {
        contactChapter?.classList.remove("is-gateway");
        contactChapter?.classList.remove("is-gateway-release");
        contactChapter?.classList.remove("is-gateway-done");
      },
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.14) syncGateway(-1, "Docking");
        else if (p < 0.38) syncGateway(0, "01 — Ready");
        else if (p < 0.62) syncGateway(1, "02 — Build");
        else if (p < 0.84) syncGateway(2, "03 — Launch");
        else syncGateway(3, "Open");
      },
    },
  });

  /* Docking sequence */
  const dockStart = 0;
  tl.to(dock, { scale: 0.72, autoAlpha: 1, duration: ACT * 0.45, ease: "power1.out" }, dockStart);
  tl.to(dockGlow, { scale: 0.95, opacity: 0.5, duration: ACT * 0.42, ease: "power1.out" }, dockStart + ACT * 0.05);
  tl.to(rings, { scale: 0.85, opacity: 0.38, duration: ACT * 0.4, ease: "power1.out", stagger: 0.04 }, dockStart + ACT * 0.08);
  tl.to(arms, { scale: 0.82, opacity: 0.4, duration: ACT * 0.38, ease: "power1.out", stagger: 0.05 }, dockStart + ACT * 0.1);
  tl.to(core, { scale: 0.85, autoAlpha: 0.8, duration: ACT * 0.38, ease: "power1.out" }, dockStart + ACT * 0.12);
  tl.to(corePulse, { scale: 1, opacity: 0.65, duration: ACT * 0.35, ease: "power1.out" }, dockStart + ACT * 0.14);

  BEATS.forEach((beat, i) => {
    const start = ACT * (i + 0.8);
    const slide = beats[i];
    const arm = arms[i];

    if (i > 0) {
      tl.to(beats[i - 1], { autoAlpha: 0, y: -40, scale: 1.05, duration: ACT * 0.26, ease: "power1.in" }, start);
      tl.to(arms[i - 1], { scale: 0.85, opacity: 0.35, duration: ACT * 0.24, ease: "none" }, start);
    }

    tl.to(dock, { rotation: (i + 1) * 16, scale: 0.78 + i * 0.06, duration: ACT * 0.48, ease: "none" }, start);
    tl.to(dockGlow, { scale: 1.05 + i * 0.1, opacity: 0.55 + i * 0.1, duration: ACT * 0.42, ease: "none" }, start);
    tl.to(rings, { scale: 0.95 + i * 0.08, opacity: 0.45 + i * 0.08, duration: ACT * 0.4, ease: "none", stagger: 0.03 }, start);
    tl.to(arm, { scale: 1.15, opacity: 1, duration: ACT * 0.36, ease: "power1.out" }, start + ACT * 0.06);
    tl.to(corePulse, { scale: 1.2 + i * 0.1, opacity: 0.8, duration: ACT * 0.3, ease: "sine.inOut" }, start + ACT * 0.1);
    tl.to(corePulse, { scale: 1, opacity: 0.65, duration: ACT * 0.22, ease: "sine.inOut" }, start + ACT * 0.32);

    tl.fromTo(
      slide,
      { autoAlpha: 0, y: 60, scale: 0.8 },
      { autoAlpha: 1, y: 0, scale: 1, duration: ACT * 0.42, ease: "power1.out" },
      start + ACT * 0.08
    );
  });

  /* Open — all arms live, release inquiry */
  const open = ACT * 3.65;
  tl.to(beats[2], { autoAlpha: 0, y: -36, scale: 1.06, duration: ACT * 0.26, ease: "power1.in" }, open);
  tl.to(arms, { scale: 1, opacity: 1, duration: ACT * 0.38, ease: "power1.out", stagger: 0.04 }, open + ACT * 0.05);
  tl.to(dock, { scale: 1.15, rotation: 58, duration: ACT * 0.52, ease: "power1.inOut" }, open);
  tl.to(dockGlow, { scale: 1.45, opacity: 0.8, duration: ACT * 0.48, ease: "power1.out" }, open + ACT * 0.05);
  tl.to(rings, { scale: 1.2, opacity: 0.7, duration: ACT * 0.45, ease: "power1.out", stagger: 0.03 }, open + ACT * 0.06);
  tl.to(core, { scale: 1.1, autoAlpha: 1, duration: ACT * 0.4, ease: "power1.out" }, open + ACT * 0.08);
  tl.to(corePulse, { scale: 1.5, opacity: 1, duration: ACT * 0.42, ease: "power1.out" }, open + ACT * 0.1);
  tl.fromTo(
    release,
    { autoAlpha: 0, y: 32 },
    { autoAlpha: 1, y: 0, duration: ACT * 0.4, ease: "power1.out" },
    open + ACT * 0.16
  );
  tl.to([dock, dockGlow, release], { autoAlpha: 0, duration: ACT * 0.32, ease: "power1.in" }, open + ACT * 0.62);

  syncGateway(-1, "Docking");
}