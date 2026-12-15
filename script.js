(() => {
  "use strict";
  document.documentElement.classList.add("js-motion");

  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    };
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  }

  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal content as it enters the viewport. Works on both desktop and mobile.
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-visual, .trust-inner, .section-heading, .service-card, .project-card, .portfolio-note, .process-step, .about-visual, .about-copy, .contact-intro, .contact-panel"
  );
  revealTargets.forEach((element, index) => {
    element.setAttribute("data-reveal", element.classList.contains("hero-copy") ? "left" : element.classList.contains("hero-visual") ? "right" : "up");
    if (element.matches(".service-card, .project-card, .process-step")) {
      element.style.transitionDelay = `${(index % 4) * 85}ms`;
    }
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }

  const serviceSelect = document.getElementById("service");
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      if (serviceSelect) {
        const requested = link.dataset.service || "";
        const match = Array.from(serviceSelect.options).find(option =>
          option.value === requested || option.textContent.trim() === requested ||
          (requested.includes("Management") && option.textContent.includes("Management")) ||
          (requested.includes("Hospital") && option.textContent.includes("Management")) ||
          (requested.includes("School") && option.textContent.includes("Management"))
        );
        if (match) serviceSelect.value = match.value;
      }
    });
  });

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const whatsappButton = document.getElementById("sendWhatsApp");
  const emailTo = "lalitkumar962789@gmail.com";
  const whatsappNumber = "916397908139";
  function getEnquiry() {
    if (!form || !form.reportValidity()) return null;
    const data = new FormData(form);
    return {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      service: String(data.get("service") || "").trim(),
      message: String(data.get("message") || "").trim()
    };
  }
  function buildMessage(enquiry) {
    return ["New project enquiry - LATechSolution", "", `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`, `Phone: ${enquiry.phone || "Not provided"}`,
      `Service: ${enquiry.service || "Not specified"}`, "", "Project details:", enquiry.message].join("\n");
  }
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const enquiry = getEnquiry();
    if (!enquiry) return;
    const subject = encodeURIComponent(`Project enquiry from ${enquiry.name}`);
    const body = encodeURIComponent(buildMessage(enquiry));
    if (status) status.textContent = "Your email application is opening with the enquiry details.";
    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
  });
  if (whatsappButton) whatsappButton.addEventListener("click", () => {
    const enquiry = getEnquiry();
    if (!enquiry) return;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildMessage(enquiry))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    if (status) status.textContent = "WhatsApp is opening with your enquiry details.";
  });
})();
