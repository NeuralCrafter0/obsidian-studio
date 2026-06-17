import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SECTION_MOODS = {
  hero: { tint: "#6b7fd4", strength: 0, bloom: 1.05, cameraZ: 22 },
  story: { tint: "#8a9cb8", strength: 0.2, bloom: 1.02, cameraZ: 21.7 },
  capabilities: { tint: "#3d8fd4", strength: 0.36, bloom: 1.12, cameraZ: 21.4 },
  work: { tint: "#c47a5a", strength: 0.3, bloom: 1.08, cameraZ: 21.5 },
  impact: { tint: "#5a9a72", strength: 0.28, bloom: 1.06, cameraZ: 21.6 },
  contact: { tint: "#7a66cc", strength: 0.4, bloom: 1.14, cameraZ: 21.3 },
};

const SECTIONS = [
  { id: "hero", selector: "#heroDescent" },
  { id: "story", selector: "#story" },
  { id: "capabilities", selector: "#capabilities" },
  { id: "work", selector: "#work" },
  { id: "impact", selector: "#impact" },
  { id: "contact", selector: "#contact" },
];

export function initAtmosphere(cosmic) {
  if (!cosmic?.setSectionMood) return;

  const { setSectionMood } = cosmic;

  function applyMood(sectionId) {
    const mood = SECTION_MOODS[sectionId];
    if (!mood) return;
    setSectionMood(mood);
    document.body.dataset.section = sectionId;
  }

  applyMood("hero");

  SECTIONS.forEach(({ id, selector }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    const start = id === "hero" ? "top top" : "top 58%";
    const end = id === "hero" ? "bottom top" : "bottom 42%";

    ScrollTrigger.create({
      trigger: el,
      start,
      end,
      onEnter: () => applyMood(id),
      onEnterBack: () => applyMood(id),
    });
  });

  gsap.utils.toArray(".jump-line[data-jump]").forEach((line) => {
    const glow = line.querySelector(".jump-line-glow");
    const nodes = line.querySelectorAll(".jump-line-node");

    gsap.set(line, { scaleY: 0, opacity: 0, transformOrigin: "50% 0%" });
    gsap.set(glow, { opacity: 0, scaleY: 0.4 });
    gsap.set(nodes, { scale: 0, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: line,
        start: "top 92%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(line, {
      scaleY: 1,
      opacity: 1,
      duration: 0.7,
      ease: "power3.out",
    })
      .to(
        glow,
        {
          opacity: 0.55,
          scaleY: 1,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.45"
      )
      .to(
        nodes,
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.12,
          ease: "back.out(2)",
        },
        "-=0.35"
      );
  });

  gsap.utils.toArray(".chapter-inner").forEach((inner) => {
    const chapter = inner.closest(".chapter");
    if (!chapter) return;

    gsap.to(inner, {
      y: inner.querySelector(".work-grid, .cards-grid") ? -18 : -28,
      ease: "none",
      scrollTrigger: {
        trigger: chapter,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  });

  const storyFrame = document.querySelector(".story-frame");
  if (storyFrame) {
    gsap.to(storyFrame, {
      y: -20,
      ease: "none",
      scrollTrigger: {
        trigger: "#story",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.4,
      },
    });
  }

  gsap.utils.toArray(".chapter-label.reveal-up").forEach((label) => {
    gsap.to(label, {
      x: 8,
      ease: "none",
      scrollTrigger: {
        trigger: label.closest(".chapter") || label,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.6,
      },
    });
  });
}