import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/story.css";
import "../../styles/story-world.css";

const BEATS = ["pages", "worlds", "converge"];
const STORY_MOODS = {
  pages: { tint: "#cc6670", strength: 0.38, bloom: 1.1, cameraZ: 21.4 },
  worlds: { tint: "#6b8fd4", strength: 0.42, bloom: 1.14, cameraZ: 21.2 },
  converge: { tint: "#8878c8", strength: 0.4, bloom: 1.12, cameraZ: 21.3 },
};

export function initStory({ cosmic = null } = {}) {
  const storyLines = gsap.utils.toArray(".story-line span");
  const storyDots = gsap.utils.toArray(".story-dot");
  const storyDotFills = gsap.utils.toArray(".story-dot-fill");
  const storyHint = document.querySelector(".story-hint");
  const storyKicker = document.querySelector(".story-kicker");
  const lineWraps = gsap.utils.toArray(".story-line");
  const storyPin = document.querySelector(".story-pin");

  const orbPages = document.querySelector(".story-world-orb--pages");
  const orbWorlds = document.querySelector(".story-world-orb--worlds");
  const orbConverge = document.querySelector(".story-world-orb--converge");

  const worldPages = document.querySelector('[data-world="pages"]');
  const worldWorlds = document.querySelector('[data-world="worlds"]');
  const worldMotion = document.querySelector('[data-world="motion"]');
  const worldPhysics = document.querySelector('[data-world="physics"]');
  const worldStory = document.querySelector('[data-world="story"]');
  const worldStrike = document.querySelector(".story-world-strike");

  if (!storyLines.length) return;

  let activeBeat = -1;

  function syncBeat(beatIndex) {
    if (beatIndex === activeBeat) return;
    activeBeat = beatIndex;

    storyPin?.classList.remove("is-beat-pages", "is-beat-worlds", "is-beat-converge");
    const beatName = BEATS[beatIndex];
    if (beatName) storyPin?.classList.add(`is-beat-${beatName}`);

    lineWraps.forEach((wrap, i) => wrap.classList.toggle("is-active", i === beatIndex));
    storyDots.forEach((dot, i) => dot.classList.toggle("is-lit", i <= beatIndex));

    const mood = STORY_MOODS[beatName];
    if (mood && cosmic?.setSectionMood) cosmic.setSectionMood(mood);
  }

  gsap.set(storyLines, { y: "100%", opacity: 0, scale: 0.97 });
  if (storyHint) gsap.set(storyHint, { opacity: 1, y: 0 });

  gsap.set([orbPages, orbWorlds, orbConverge], { opacity: 0 });
  if (worldPages) gsap.set(worldPages, { opacity: 0, scale: 1.12, y: 40, xPercent: -50 });
  if (worldWorlds) gsap.set(worldWorlds, { opacity: 0, scale: 0.72, xPercent: -50, yPercent: -50 });
  if (worldMotion) gsap.set(worldMotion, { opacity: 0, xPercent: -12 });
  if (worldPhysics) gsap.set(worldPhysics, { opacity: 0, xPercent: 12, right: 0, left: "auto" });
  if (worldStory) gsap.set(worldStory, { opacity: 0, y: 48, xPercent: -50 });
  if (worldStrike) gsap.set(worldStrike, { scaleX: 0 });

  const ACT = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#story",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.25,
      pin: ".story-pin",
      anticipatePin: 1,
      onUpdate: (self) => {
        const beatIndex = Math.min(2, Math.floor(self.progress * 3));
        syncBeat(beatIndex);
      },
    },
  });

  /* ── Act 1: Pages ── */
  const a1 = 0;

  if (orbPages) {
    tl.to(orbPages, { opacity: 0.72, duration: ACT * 0.45, ease: "none" }, a1);
    tl.to(orbPages, { opacity: 0, duration: ACT * 0.35, ease: "none" }, a1 + ACT * 0.58);
  }

  if (worldPages) {
    tl.fromTo(
      worldPages,
      { opacity: 0, scale: 1.12, y: 40 },
      { opacity: 0.82, scale: 1, y: 0, duration: ACT * 0.5, ease: "power1.out" },
      a1
    );
    if (worldStrike) {
      tl.to(worldStrike, { scaleX: 1, duration: ACT * 0.12, ease: "power1.inOut" }, a1 + ACT * 0.42);
    }
    tl.to(worldPages, { opacity: 0, scale: 1.06, y: -60, duration: ACT * 0.32, ease: "power1.in" }, a1 + ACT * 0.58);
  }

  tl.fromTo(
    storyLines[0],
    { y: "108%", opacity: 0, scale: 0.96 },
    { y: "0%", opacity: 1, scale: 1, duration: ACT * 0.55, ease: "power1.out" },
    a1
  );
  tl.to(storyDotFills[0], { width: "100%", duration: ACT * 0.35, ease: "none" }, a1 + ACT * 0.15);
  if (storyHint) tl.to(storyHint, { opacity: 0, y: -8, duration: ACT * 0.25, ease: "none" }, a1 + ACT * 0.2);
  if (storyKicker) tl.to(storyKicker, { opacity: 0.35, duration: ACT * 0.3, ease: "none" }, a1 + ACT * 0.2);
  tl.to(storyLines[0], { y: "-40%", opacity: 0.06, scale: 0.94, duration: ACT * 0.38, ease: "power1.in" }, a1 + ACT * 0.58);

  /* ── Act 2: Worlds ── */
  const a2 = ACT;

  if (orbWorlds) {
    tl.to(orbWorlds, { opacity: 0.78, duration: ACT * 0.42, ease: "none" }, a2);
    tl.to(orbWorlds, { opacity: 0, duration: ACT * 0.32, ease: "none" }, a2 + ACT * 0.6);
  }

  if (worldWorlds) {
    tl.fromTo(
      worldWorlds,
      { opacity: 0, scale: 0.72 },
      { opacity: 0.88, scale: 1, duration: ACT * 0.52, ease: "power1.out" },
      a2 + ACT * 0.05
    );
    tl.to(worldWorlds, { opacity: 0, scale: 1.04, duration: ACT * 0.3, ease: "power1.in" }, a2 + ACT * 0.62);
  }

  tl.fromTo(
    storyLines[1],
    { y: "80%", opacity: 0, scale: 0.97 },
    { y: "0%", opacity: 1, scale: 1, duration: ACT * 0.5, ease: "power1.out" },
    a2 + ACT * 0.08
  );
  tl.to(storyDotFills[1], { width: "100%", duration: ACT * 0.32, ease: "none" }, a2 + ACT * 0.2);
  tl.to(storyLines[1], { y: "-40%", opacity: 0.06, scale: 0.94, duration: ACT * 0.36, ease: "power1.in" }, a2 + ACT * 0.6);

  /* ── Act 3: Motion · Physics · Story ── */
  const a3 = ACT * 2;

  if (orbConverge) {
    tl.to(orbConverge, { opacity: 0.7, duration: ACT * 0.45, ease: "none" }, a3);
  }

  if (worldMotion && worldPhysics && worldStory) {
    tl.to(worldMotion, { opacity: 0.78, xPercent: 0, duration: ACT * 0.42, ease: "power1.out" }, a3 + ACT * 0.06);
    tl.to(worldPhysics, { opacity: 0.78, xPercent: 0, duration: ACT * 0.42, ease: "power1.out" }, a3 + ACT * 0.12);
    tl.to(worldStory, { opacity: 0.78, y: 0, duration: ACT * 0.42, ease: "power1.out" }, a3 + ACT * 0.18);
  }

  tl.fromTo(
    storyLines[2],
    { y: "80%", opacity: 0, scale: 0.97 },
    { y: "0%", opacity: 1, scale: 1, duration: ACT * 0.5, ease: "power1.out" },
    a3 + ACT * 0.1
  );
  tl.to(storyDotFills[2], { width: "100%", duration: ACT * 0.32, ease: "none" }, a3 + ACT * 0.22);
}