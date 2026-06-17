import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCoarsePointer, prefersReducedMotion } from "../utils/device.js";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
let tickerBound = false;

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion() || isCoarsePointer()) return null;

  document.documentElement.classList.add("lenis", "lenis-smooth");

  lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.88,
    touchMultiplier: 1.15,
    autoResize: true,
    allowNestedScroll: true,
    overscroll: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  if (!tickerBound) {
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    tickerBound = true;
  }

  return lenis;
}

export function getLenis() {
  return lenis;
}

export function stopSmoothScroll() {
  lenis?.stop();
}

export function startSmoothScroll() {
  lenis?.start();
}

export function smoothScrollTo(target, options = {}) {
  if (!lenis) {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + (options.offset || 0);
    window.scrollTo({ top, behavior: "smooth" });
    return;
  }

  lenis.scrollTo(target, options);
}

export function refreshSmoothScroll() {
  lenis?.resize();
  ScrollTrigger.refresh();
}