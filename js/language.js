const translations = {
  "zh-Hant": {
    nav_home: "首頁",
    nav_philosophy: "品牌理念",
    nav_menu: "菜單",
    nav_gallery: "餐廳環境",
    nav_reserve: "線上訂位",
    nav_contact: "聯絡我們",
    hero_sub: "台南安平 · 當代台灣料理",
    hero_title: "家的溫暖，餐桌上的美好日常。",
    hero_desc: "家的溫暖、日常的美味、細膩的款待。",
    hero_cta: "立即訂位",
    phil_label: "OUR PHILOSOPHY",
    phil_title: "品牌理念",
    phil_quote: "「家的溫暖、日常的美味、細膩的款待」",
    phil_p1: "家KA 坐落於台南安平，我們以當代台灣料理的視角，重新詮釋日常餐桌上的熟悉風味。",
    phil_p2: "從空間氛圍到每一道料理的呈現，我們希望帶給每位賓客如同回家般的放鬆與細緻的款待體驗。",
    menu_label: "MENU",
    menu_title: "餐點菜單",
    menu_notice: "目前為菜單排版預留位置（Placeholder），實際菜色與新台幣價格請由店家更新。",
    tab_all: "全部",
    tab_starter: "前菜",
    tab_main: "主餐",
    tab_drink: "飲品",
    dish1_name: "季節前菜（範例佔位）",
    dish1_desc: "請替換為實際當季前菜名稱與食材說明。",
    dish2_name: "主廚推薦主餐（範例佔位）",
    dish2_desc: "請替換為實際主餐名稱與烹調方式說明。",
    dish3_name: "經典風味小點（範例佔位）",
    dish3_desc: "請替換為實際小點或配菜說明。",
    dish4_name: "精選茶飲（範例佔位）",
    dish4_desc: "請替換為實際茶飲或無酒精特調說明。",
    gal_label: "GALLERY",
    gal_title: "餐廳環境與料理",
    res_label: "RESERVATIONS",
    res_title: "線上訂位",
    res_desc: "誠摯邀請您透過官方 Inline 系統預約用餐席次。實際開放時段與訂位規則以 Inline 頁面顯示為準。",
    res_btn: "前往 Inline 線上訂位",
    loc_label: "LOCATION & CONTACT",
    loc_title: "餐廳位置與聯絡我們",
    loc_addr_label: "地址",
    loc_addr: "安平區慶平路206號，台南市 70845，台灣",
    loc_ig_label: "Instagram",
    loc_dir: "Google 地圖導航",
    footer_note: "台南安平 · 當代台灣料理"
  },
  en: {
    nav_home: "Home",
    nav_philosophy: "Our Philosophy",
    nav_menu: "Menu",
    nav_gallery: "Gallery",
    nav_reserve: "Reservations",
    nav_contact: "Contact",
    hero_sub: "ANPING, TAINAN · CONTEMPORARY TAIWANESE",
    hero_title: "The warmth of home, shared through everyday dining.",
    hero_desc: "The warmth of home, everyday deliciousness, and thoughtful hospitality.",
    hero_cta: "Reserve a Table",
    phil_label: "OUR PHILOSOPHY",
    phil_title: "Our Philosophy",
    phil_quote: "\"The warmth of home, everyday deliciousness, and thoughtful hospitality.\"",
    phil_p1: "Located in Anping District, Tainan, 家KA reimagines familiar everyday flavors through the lens of contemporary Taiwanese cuisine.",
    phil_p2: "From the atmosphere of the space to the presentation of every dish, we strive to offer the comfort of home paired with refined hospitality.",
    menu_label: "MENU",
    menu_title: "Menu",
    menu_notice: "These entries are clearly labeled placeholders. Replace with actual dishes and NT$ pricing before publishing.",
    tab_all: "All",
    tab_starter: "Starters",
    tab_main: "Mains",
    tab_drink: "Drinks",
    dish1_name: "Seasonal Starter (Placeholder)",
    dish1_desc: "Replace with actual starter name and ingredient notes.",
    dish2_name: "Featured Main Course (Placeholder)",
    dish2_desc: "Replace with actual main dish name and description.",
    dish3_name: "House Side Dish (Placeholder)",
    dish3_desc: "Replace with actual small plate or side description.",
    dish4_name: "Selected Tea (Placeholder)",
    dish4_desc: "Replace with actual tea or beverage description.",
    gal_label: "GALLERY",
    gal_title: "Atmosphere & Cuisine",
    res_label: "RESERVATIONS",
    res_title: "Reservations",
    res_desc: "Reserve your table through our official Inline booking platform. Availability and dining policies are shown directly on Inline.",
    res_btn: "Book via Inline",
    loc_label: "LOCATION & CONTACT",
    loc_title: "Location & Contact",
    loc_addr_label: "Address",
    loc_addr: "No. 206, Qingping Rd., Anping Dist., Tainan City 70845, Taiwan",
    loc_ig_label: "Instagram",
    loc_dir: "Get Directions",
    footer_note: "Anping, Tainan · Contemporary Taiwanese Cuisine"
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations["zh-Hant"];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) toggleBtn.textContent = lang === "zh-Hant" ? "EN" : "繁體中文";
  localStorage.setItem("ka_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("ka_lang") || "zh-Hant";
  setLanguage(saved);
  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = document.documentElement.lang === "zh-Hant" ? "en" : "zh-Hant";
      setLanguage(next);
    });
  }
});