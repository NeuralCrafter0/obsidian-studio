import "../styles/main.css";
import "../styles/mobile.css";
import { splitLines } from "./utils/split-lines.js";
import { initCosmicScene } from "./cosmic/scene.js";
import { initHeroPreloader } from "./hero/preloader.js";
import { initShipCursor } from "./cursor/ship-cursor.js";
import { initScrollExperience } from "./scroll/experience.js";
import { initSmoothScroll, refreshSmoothScroll } from "./scroll/smooth-scroll.js";
import { initCaseStudyPanel } from "./work/case-study-panel.js";
import "../styles/work-visuals.css";
import { initContactForm } from "./contact/contact-form.js";
import { initSiteNav } from "./nav/site-nav.js";
import { isCoarsePointer } from "./utils/device.js";

splitLines(document.getElementById("title"));

const touchDevice = isCoarsePointer();
const mouseState = initCosmicScene();
const shipCursorEl = document.getElementById("shipCursor");

if (!touchDevice) {
  initShipCursor(mouseState);
}

initHeroPreloader({
  canvas: mouseState.canvas,
  shipCursor: shipCursorEl,
  enableShipCursor: !touchDevice,
  onReady: () => {
    initSmoothScroll();
    initScrollExperience({ enableTilt: !touchDevice, cosmic: mouseState });
    initCaseStudyPanel();
    initContactForm();
    initSiteNav();
    requestAnimationFrame(() => {
      requestAnimationFrame(refreshSmoothScroll);
    });
  },
});