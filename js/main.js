document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Menu category filter
  const tabBtns = document.querySelectorAll(".tab-btn");
  const items = document.querySelectorAll(".menu-item");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-filter");
      items.forEach((item) => {
        const match = cat === "all" || item.getAttribute("data-category") === cat;
        item.classList.toggle("hidden", !match);
      });
    });
  });
});