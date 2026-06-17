import gsap from 'gsap';

export function initHeroPreloader({ canvas, shipCursor, onReady, enableShipCursor = true }) {
const preloader = document.getElementById("preloader");
const preloaderBar = document.getElementById("preloaderBar");
const preloaderPct = document.getElementById("preloaderPct");
const hero = document.getElementById("hero");
const enterCue = document.getElementById("enterCue");
const chars = document.querySelectorAll(".hero-title .char");
const eyebrow = document.querySelector("#eyebrow span");
const tagline = document.querySelector("#tagline span");
const loadObj = { progress: 0 };

gsap.timeline({ delay: 0.3 })
  .to(loadObj, {
    progress: 100,
    duration: 1.8,
    ease: "power2.inOut",
    onUpdate: () => {
      const p = Math.round(loadObj.progress);
      preloaderBar.style.width = p + "%";
      preloaderPct.textContent = p;
    },
  })
  .to(preloader, {
    opacity: 0,
    duration: 0.7,
    ease: "power2.inOut",
    onStart: () => { hero.style.visibility = "visible"; },
  })
  .set(preloader, { display: "none" })
  .add(() => {
    document.body.classList.add("is-ready");
    if (enableShipCursor && shipCursor) {
      document.body.classList.add("cursor-ship");
      shipCursor.style.opacity = "1";
    }
    onReady();
  })
  .to(canvas, { opacity: 1, duration: 1.6, ease: "power2.out" }, "-=0.4")
  .from(eyebrow, { y: "110%", duration: 0.9, ease: "power3.out" }, "-=1.2")
  .from(chars, {
    y: "120%",
    opacity: 0,
    rotateX: -40,
    duration: 1.1,
    stagger: 0.035,
    ease: "power3.out",
  }, "-=0.85")
  .from(tagline, { y: 24, opacity: 0, duration: 0.9, ease: "power2.out" }, "-=0.5")
  .fromTo(
    enterCue,
    { visibility: "hidden", opacity: 0, y: 10 },
    { visibility: "visible", opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
    "-=0.3"
  );

gsap.to(".hero-enter-line", {
  scaleY: 0.3,
  opacity: 0.35,
  duration: 1.4,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

[document.querySelector(".line-1"), document.querySelector(".line-2"), tagline].forEach((el, i) => {
  window.addEventListener("mousemove", (e) => {
    if (!el) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    gsap.to(el, {
      x: nx * (i + 1) * 6,
      y: ny * (i + 1) * 3,
      duration: 0.8,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
});
}

