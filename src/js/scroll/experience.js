import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initStory } from "./story.js";
import { initAtmosphere } from "./atmosphere.js";
import { initWorkCinema } from "./work-cinema.js";
import { initImpactMonument } from "./impact-monument.js";
import { initCapabilitiesEngine } from "./capabilities-engine.js";
import { initHeroDescent } from "./hero-descent.js";
import { initContactGateway } from "./contact-gateway.js";
import "../../styles/atmosphere.css";

gsap.registerPlugin(ScrollTrigger);

export function initScrollExperience({ enableTilt = true, cosmic = null } = {}) {
  initHeroDescent({ cosmic });
  initStory({ cosmic });
  initAtmosphere(cosmic);

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    });
  });

  initCapabilitiesEngine({ cosmic });
  initWorkCinema({ cosmic });
  initImpactMonument({ cosmic });
  initContactGateway({ cosmic });

  if (enableTilt) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      const maxTilt = card.classList.contains("work-card") ? 8 : 11;

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--ry", `${px * maxTilt}deg`);
        card.style.setProperty("--rx", `${-py * maxTilt}deg`);
        card.style.setProperty("--lift", "-10px");
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--lift", "0px");
      });
    });
  }

}

