import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/contact.css";

const EMAIL = "hello@obsidian.studio";

export function initContactForm() {
  const form = document.getElementById("contactForm");
  const panel = document.getElementById("contactPanel");
  const success = document.getElementById("contactSuccess");
  const resetBtn = document.getElementById("contactReset");

  if (!form || !panel) return;

  gsap.registerPlugin(ScrollTrigger);

  const gateway = document.getElementById("contactGateway");
  const useGateway = gateway && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!useGateway) {
    gsap.from(panel, {
      y: 40,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: panel,
        start: "top 88%",
      },
    });
  }

  gsap.from(".contact-field, .contact-submit", {
    y: 22,
    opacity: 0,
    duration: 0.55,
    stagger: 0.06,
    ease: "power2.out",
    scrollTrigger: {
      trigger: form,
      start: useGateway ? "top 95%" : "top 90%",
    },
  });

  function clearErrors() {
    form.querySelectorAll(".contact-field").forEach((f) => f.classList.remove("is-error"));
    form.querySelectorAll(".contact-error").forEach((e) => (e.textContent = ""));
  }

  function setError(name, message) {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return;
    field.classList.add("is-error");
    const err = field.querySelector(".contact-error");
    if (err) err.textContent = message;
  }

  function validate(data) {
    clearErrors();
    let valid = true;

    if (!data.name.trim()) {
      setError("name", "Name required");
      valid = false;
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("email", "Valid email required");
      valid = false;
    }
    if (!data.message.trim()) {
      setError("message", "Tell us about your project");
      valid = false;
    }

    return valid;
  }

  function showSuccess() {
    gsap.set(success, { opacity: 0, scale: 0.96 });
    success.classList.add("is-visible");
    gsap.to(success, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" });
    gsap.from(".contact-success-icon, .contact-success-title, .contact-success-body", {
      y: 16,
      opacity: 0,
      duration: 0.45,
      stagger: 0.08,
      ease: "power2.out",
      delay: 0.1,
    });
  }

  function hideSuccess() {
    gsap.to(success, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        success.classList.remove("is-visible");
        form.reset();
        clearErrors();
      },
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: form.name.value,
      email: form.email.value,
      company: form.company.value,
      type: form.type.value,
      message: form.message.value,
    };

    if (!validate(data)) return;

    const submitBtn = form.querySelector(".contact-submit");
    submitBtn.disabled = true;

    const subject = encodeURIComponent(`Project inquiry — ${data.name}${data.company ? ` (${data.company})` : ""}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "—"}\nProject type: ${data.type}\n\n${data.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      submitBtn.disabled = false;
      showSuccess();
    }, 600);
  });

  resetBtn?.addEventListener("click", hideSuccess);

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      const field = input.closest(".contact-field");
      field?.classList.remove("is-error");
      const err = field?.querySelector(".contact-error");
      if (err) err.textContent = "";
    });
  });
}