import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/nav.css";
import { getLenis, smoothScrollTo } from "../scroll/smooth-scroll.js";

const SECTIONS = [
  { id: "story", selector: "#story" },
  { id: "capabilities", selector: "#capabilities" },
  { id: "work", selector: "#work" },
  { id: "impact", selector: "#impact" },
  { id: "contact", selector: "#contact" },
];

export function initSiteNav() {
  const nav = document.getElementById("siteNav");
  const progressFill = document.getElementById("navProgressFill");
  const toggle = document.getElementById("navToggle");
  const links = nav?.querySelectorAll(".nav-link[data-section]");

  if (!nav || !progressFill) return;

  gsap.registerPlugin(ScrollTrigger);

  function setActive(sectionId) {
    links?.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === sectionId);
    });
  }

  function updateProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
    progressFill.style.transform = `scaleX(${pct})`;
  }

  function showNav() {
    if (nav.classList.contains("is-visible")) return;
    nav.classList.add("is-visible");
    nav.setAttribute("aria-hidden", "false");
  }

  function hideNav() {
    if (window.scrollY > window.innerHeight * 0.35) return;
    nav.classList.remove("is-visible");
    nav.setAttribute("aria-hidden", "true");
  }

  ScrollTrigger.create({
    trigger: "#heroDescent",
    start: "bottom top",
    onEnter: showNav,
    onLeaveBack: hideNav,
  });

  SECTIONS.forEach(({ id, selector }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    ScrollTrigger.create({
      trigger: el,
      start: "top 55%",
      end: "bottom 45%",
      onEnter: () => setActive(id),
      onEnterBack: () => setActive(id),
    });
  });

  const lenis = getLenis();
  if (lenis) {
    lenis.on("scroll", updateProgress);
  } else {
    window.addEventListener("scroll", updateProgress, { passive: true });
  }
  updateProgress();

  function scrollToTarget(target) {
    const el = document.querySelector(target);
    if (!el) return;

    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");

    const navHeight = nav.offsetHeight + 16;
    smoothScrollTo(el, { offset: -navHeight, duration: 1.35 });
  }

  nav.querySelectorAll("[data-nav-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("href");
      if (target === "#top") {
        smoothScrollTo(0, { duration: 1.35 });
        return;
      }
      scrollToTarget(target);
    });
  });

  toggle?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.body.classList.remove("nav-open");
  });
}