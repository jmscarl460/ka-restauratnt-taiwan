document.addEventListener("DOMContentLoaded", function () {
  var i, j;

  // Mobile nav toggle
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
      } else {
        navLinks.classList.add("open");
      }
    });
    var links = navLinks.querySelectorAll("a");
    for (i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    }
  }

  // Menu tab panel switcher
  var tabBtns = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".menu-panel");
  for (i = 0; i < tabBtns.length; i++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        for (j = 0; j < tabBtns.length; j++) {
          tabBtns[j].classList.remove("active");
        }
        btn.classList.add("active");
        var target = btn.getAttribute("data-filter");
        for (j = 0; j < panels.length; j++) {
          if (panels[j].getAttribute("data-panel") === target) {
            panels[j].classList.remove("hidden");
          } else {
            panels[j].classList.add("hidden");
          }
        }
      });
    })(tabBtns[i]);
  }

  // Gallery Lightbox
  var triggers = document.querySelectorAll(".lightbox-trigger");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var currentIdx = 0;

  function openLightbox(idx) {
    if (!triggers.length || !lightbox || !lbImg) return;
    currentIdx = (idx + triggers.length) % triggers.length;
    lbImg.src = triggers[currentIdx].src;
    lbImg.alt = triggers[currentIdx].alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightbox && triggers.length > 0) {
    for (i = 0; i < triggers.length; i++) {
      (function (img, idx) {
        img.addEventListener("click", function () {
          openLightbox(idx);
        });
        img.addEventListener("keydown", function (e) {
          var key = e.key || e.keyCode;
          if (key === "Enter" || key === " " || key === 13 || key === 32) {
            e.preventDefault();
            openLightbox(idx);
          }
        });
      })(triggers[i], i);
    }
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(currentIdx - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { openLightbox(currentIdx + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      var key = e.key || e.keyCode;
      if (key === "Escape" || key === "Esc" || key === 27) closeLightbox();
      if (key === "ArrowLeft" || key === "Left" || key === 37) openLightbox(currentIdx - 1);
      if (key === "ArrowRight" || key === "Right" || key === 39) openLightbox(currentIdx + 1);
    });
  }

  // Subtle fade-in on scroll (only if IntersectionObserver is supported)
  var sections = document.querySelectorAll(".section");
  if ("IntersectionObserver" in window) {
    for (i = 0; i < sections.length; i++) {
      sections[i].classList.add("fade-section");
    }
    var observer = new IntersectionObserver(
      function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            entries[k].target.classList.add("visible");
            observer.unobserve(entries[k].target);
          }
        }
      },
      { threshold: 0.1 }
    );
    for (i = 0; i < sections.length; i++) {
      observer.observe(sections[i]);
    }
  }
});
