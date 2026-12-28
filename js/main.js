document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Menu tab panel switcher
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".menu-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-filter");
      panels.forEach((panel) => {
        panel.classList.toggle("hidden", panel.getAttribute("data-panel") !== target);
      });
    });
  });

  // Gallery Lightbox
  const triggers = Array.from(document.querySelectorAll(".lightbox-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  let currentIdx = 0;

  function openLightbox(idx) {
    currentIdx = (idx + triggers.length) % triggers.length;
    lbImg.src = triggers[currentIdx].src;
    lbImg.alt = triggers[currentIdx].alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightbox && triggers.length > 0) {
    triggers.forEach((img, idx) => {
      img.addEventListener("click", () => openLightbox(idx));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => openLightbox(currentIdx - 1));
    lbNext.addEventListener("click", () => openLightbox(currentIdx + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentIdx - 1);
      if (e.key === "ArrowRight") openLightbox(currentIdx + 1);
    });
  }

  // Subtle fade-in on scroll
  const sections = document.querySelectorAll(".section");
  if ("IntersectionObserver" in window) {
    sections.forEach((sec) => sec.classList.add("fade-section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
});
