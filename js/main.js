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



// Order Cart & Payment Form -> Pre-filled WhatsApp Send (ES5 Compatible)
document.addEventListener("DOMContentLoaded", function () {
  // Replace with the restaurant's WhatsApp number (digits only, include country code, no +)
  var WHATSAPP_NUMBER = "886XXXXXXXXX";

  var cart = {};
  var cartList = document.getElementById("order-cart-list");
  var totalEl = document.getElementById("order-total");
  var form = document.getElementById("order-form");
  var resultEl = document.getElementById("order-result");
  var addBtns = document.querySelectorAll(".add-order-btn");

  if (!cartList || !totalEl || !form) return;

  function formatNT(num) {
    return "NT$ " + String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function getItemName(entry, lang) {
    return lang === "en" ? entry.nameEn : entry.nameZh;
  }

  function renderCart() {
    var keys = Object.keys(cart);
    var lang = document.documentElement.lang === "en" ? "en" : "zh-Hant";
    cartList.innerHTML = "";
    if (keys.length === 0) {
      var empty = document.createElement("p");
      empty.className = "muted";
      empty.id = "order-empty-msg";
      empty.setAttribute("data-i18n", "ord_empty");
      empty.textContent = lang === "en" ? "No items added yet." : "尚未加入任何品項。";
      cartList.appendChild(empty);
      totalEl.textContent = "NT$ 0";
      return;
    }

    var total = 0;
    for (var i = 0; i < keys.length; i++) {
      (function (id) {
        var entry = cart[id];
        total += entry.price * entry.qty;

        var row = document.createElement("div");
        row.className = "cart-row";

        var nameSpan = document.createElement("span");
        nameSpan.textContent = getItemName(entry, lang) + " (" + formatNT(entry.price * entry.qty) + ")";

        var qtyWrap = document.createElement("div");
        qtyWrap.className = "cart-qty-wrap";

        var minus = document.createElement("button");
        minus.type = "button";
        minus.className = "qty-btn";
        minus.textContent = "-";
        minus.addEventListener("click", function () {
          entry.qty -= 1;
          if (entry.qty <= 0) delete cart[id];
          renderCart();
        });

        var count = document.createElement("span");
        count.textContent = entry.qty;

        var plus = document.createElement("button");
        plus.type = "button";
        plus.className = "qty-btn";
        plus.textContent = "+";
        plus.addEventListener("click", function () {
          entry.qty += 1;
          renderCart();
        });

        qtyWrap.appendChild(minus);
        qtyWrap.appendChild(count);
        qtyWrap.appendChild(plus);
        row.appendChild(nameSpan);
        row.appendChild(qtyWrap);
        cartList.appendChild(row);
      })(keys[i]);
    }
    totalEl.textContent = formatNT(total);
  }

  window.refreshOrderCart = renderCart;

  for (var i = 0; i < addBtns.length; i++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var itemEl = btn.parentNode;
        var id = itemEl.getAttribute("data-id");
        var nameZh = itemEl.getAttribute("data-name-zh") || itemEl.getAttribute("data-name") || id;
        var nameEn = itemEl.getAttribute("data-name-en") || nameZh;
        var price = parseInt(itemEl.getAttribute("data-price"), 10) || 0;
        if (!cart[id]) {
          cart[id] = { nameZh: nameZh, nameEn: nameEn, price: price, qty: 1 };
        } else {
          cart[id].qty += 1;
        }
        renderCart();
      });
    })(addBtns[i]);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var lang = document.documentElement.lang === "en" ? "en" : "zh-Hant";
    var keys = Object.keys(cart);
    resultEl.classList.remove("hidden");

    if (keys.length === 0) {
      resultEl.textContent = lang === "en"
        ? "Please add at least one item before confirming."
        : "請先加入至少一項品項再確認訂單。";
      return;
    }

    var nameInput = document.getElementById("order-name").value;
    var phoneInput = document.getElementById("order-phone").value;
    var noteInput = document.getElementById("order-note").value || "";
    var payRadios = form.elements.paymentMethod;
    var selectedPay = "cash";
    for (var j = 0; j < payRadios.length; j++) {
      if (payRadios[j].checked) {
        selectedPay = payRadios[j].value;
        break;
      }
    }

    var payLabels = {
      "zh-Hant": {
        cash: "現場現金付款",
        card: "現場刷卡",
        linepay: "LINE Pay / 行動支付",
        transfer: "銀行轉帳"
      },
      en: {
        cash: "Cash at Restaurant",
        card: "Card at Restaurant",
        linepay: "LINE Pay / Mobile Pay",
        transfer: "Bank Transfer"
      }
    };

    var lines = [];
    var total = 0;
    for (var k = 0; k < keys.length; k++) {
      var it = cart[keys[k]];
      var lineTotal = it.price * it.qty;
      total += lineTotal;
      lines.push("- " + getItemName(it, lang) + " x " + it.qty + " (" + formatNT(lineTotal) + ")");
    }

    var payText = payLabels[lang][selectedPay] || selectedPay;
    var msgLines = lang === "en"
      ? [
          "Hello 家KA Restaurant, I would like to place an order:",
          "",
          lines.join("\n"),
          "",
          "Subtotal: " + formatNT(total),
          "Payment: " + payText,
          "Name: " + nameInput,
          "Phone: " + phoneInput,
          noteInput ? ("Notes: " + noteInput) : ""
        ]
      : [
          "您好，我想向 家KA Restaurant 預訂以下品項：",
          "",
          lines.join("\n"),
          "",
          "小計：" + formatNT(total),
          "付款方式：" + payText,
          "姓名：" + nameInput,
          "聯絡電話：" + phoneInput,
          noteInput ? ("備註：" + noteInput) : ""
        ];

    var message = msgLines.filter(Boolean).join("\n");
    var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

    // Show confirmation + fallback link in case pop-up blocker prevents auto-open
    resultEl.innerHTML = "";
    var infoText = document.createElement("p");
    infoText.textContent = lang === "en"
      ? "Opening WhatsApp with your order summary. If it didn't open automatically, click below:"
      : "正在開啟 WhatsApp 並帶入您的訂單摘要。若未自動開啟，請點擊下方按鈕：";

    var waLink = document.createElement("a");
    waLink.href = waUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.className = "btn btn-sm";
    waLink.style.marginTop = "0.75rem";
    waLink.textContent = lang === "en" ? "Send Order via WhatsApp" : "開啟 WhatsApp 送出訂單";

    resultEl.appendChild(infoText);
    resultEl.appendChild(waLink);

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
});

// Breadcrumb updater (ES5 Compatible, syncs with scroll & language toggle)
document.addEventListener("DOMContentLoaded", function () {
  var bcCurrent = document.getElementById("bc-current");
  if (!bcCurrent) return;

  var sectionMap = [
    { id: "home", key: "nav_home" },
    { id: "philosophy", key: "nav_philosophy" },
    { id: "menu", key: "nav_menu" },
    { id: "gallery", key: "nav_gallery" },
    { id: "reviews", key: "rev_title" },
    { id: "order", key: "nav_order" },
    { id: "reservations", key: "nav_reserve" },
    { id: "contact", key: "nav_contact" }
  ];

  function updateBreadcrumb() {
    var scrollPos = (window.pageYOffset || document.documentElement.scrollTop || 0) + 140;
    var activeKey = "nav_home";
    for (var i = 0; i < sectionMap.length; i++) {
      var el = document.getElementById(sectionMap[i].id);
      if (el && el.offsetTop <= scrollPos) {
        activeKey = sectionMap[i].key;
      }
    }
    var lang = document.documentElement.lang === "en" ? "en" : "zh-Hant";
    bcCurrent.setAttribute("data-i18n", activeKey);
    if (typeof translations !== "undefined" && translations[lang] && translations[lang][activeKey]) {
      bcCurrent.textContent = translations[lang][activeKey];
    }
  }

  updateBreadcrumb();
  window.addEventListener("scroll", updateBreadcrumb);
  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      window.setTimeout(updateBreadcrumb, 0);
    });
  }
});
