/* =========================================================
   VELISANTI — site script
   1. SHOPIER links  ← 填入 Shopier 商品連結
   2. Scent data (EN / TR)
   3. Shared header & footer
   4. Language switch (EN / TR)
   5. Scent card rendering
   6. Motion & interaction
   ========================================================= */

/* ---------- 1. Shopier links ----------
   把每個商品在 Shopier 的網址貼在引號內即可，所有「Shop」按鈕會自動套用。
   留空時按鈕會先連到 Instagram。 */
const SHOPIER = {
  sachet: "https://www.shopier.com/Velisanti/53180430",
  diffuser: "https://www.shopier.com/Velisanti/53180841",
  duo: "https://www.shopier.com/Velisanti/53181033",
  trio: "",
  set: "https://www.shopier.com/Velisanti/53181222",
  discovery: "https://www.shopier.com/Velisanti/53181510"
};
/* Prices (Turkish lira) ← 原價 was、折扣 off（%）、售價 now。
   沒有折扣就只填 now；now 留空（null）時頁面顯示「Price coming soon」。 */
const PRICES = {
  sachet:    { was: 650,  off: 20, now: 520 },
  diffuser:  { was: 1500, off: 15, now: 1275 },
  duo:       { was: 1300, off: 25, now: 970 },
  trio:      { was: 1950, off: 35, now: 1265 },   // Trio is paused; planned launch price (user, 2026-11-27)
  set:       { was: 2150, off: 20, now: 1720 },
  discovery: { now: 120 }
};
const INSTAGRAM = "https://www.instagram.com/velisanti.scent/";
/* Meta Pixel ← 貼上 Events Manager 的資料集（Pixel）ID，例如 "123456789012345"。
   留空時不載入任何 Meta 程式碼。追蹤：每頁 PageView；按 Shop 按鈕時送 InitiateCheckout（Shopier 結帳在別的網域，追不到實際付款）。 */
const META_PIXEL_ID = "1122383307500685";
if (META_PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}
function trackShopClick(key) {
  if (!META_PIXEL_ID || typeof fbq !== "function") return;
  const p = PRICES[key] || {};
  fbq("track", "InitiateCheckout", { content_ids: [key], content_type: "product", value: p.now || 0, currency: "TRY", num_items: 1 });
}
/* Footer icons. Email: fill in to make the envelope a mailto: link (until then it opens the contact section).
   TikTok / Facebook: paste the profile URL and the icon appears automatically. */
const EMAIL = "velisanti.scent@gmail.com";
const TIKTOK = "";
const FACEBOOK = "";
const ICONS = {
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none"/></svg>`,
  email: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.6 6.4 12 13l8.4-6.6"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.6a3.6 3.6 0 1 1-3.6-3.6M14 3c.5 2.6 2.3 4.3 5 4.6"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.2H8.6V13h2.7v8"/></svg>`
};

/* ---------- 2. Scents ---------- */
const COLLECTIONS = {
  eastern: { en: "Eastern Monologue", tr: "Eastern Monologue" },
  wanderer: { en: "Wanderer", tr: "Wanderer" }
};

const SCENTS = [
  {
    id: "hatira", name: "Thé Hatıra", collection: "eastern", color: "#370D0D", diffuser: false,
    quote: { en: "Some memories speak softly.", tr: "Bazı hatıralar hafifçe konuşur." },
    mood: { en: "Soft · Intimate · Timeless", tr: "Yumuşak · Samimi · Zamansız" },
    notes: { en: "Black Tea · Gentle Spice · Light Woods", tr: "Siyah Çay · Zarif Baharat · Hafif Odunsu" }
  },
  {
    id: "an", name: "Thé An", collection: "eastern", color: "#CBB08F", diffuser: false,
    quote: { en: "A moment, held gently.", tr: "Bir an, zarifçe tutulmuş." },
    mood: { en: "Pure · Calm · Present", tr: "Saf · Sakin · Şimdi" },
    notes: { en: "Oolong Tea · Citrus · Sheer Musk", tr: "Oolong Çay · Narenciye · Berrak Misk" }
  },
  {
    id: "iz", name: "Thé İz", collection: "eastern", color: "#262C20", diffuser: true,
    quote: { en: "What remains, stays close.", tr: "Kalan, hep yakın kalır." },
    mood: { en: "Deep · Smooth · Lingering", tr: "Derin · Kadifemsi · Kalıcı" },
    notes: { en: "Green Tea · Soft Florals · Cedarwood", tr: "Yeşil Çay · Hafif Çiçeksi · Sedir Ağacı" }
  },
  {
    id: "bosphorus", name: "Bosphorus Souffle", collection: "wanderer", color: "#465D6F", diffuser: false,
    quote: { en: "A breeze between two worlds.", tr: "İki dünya arasında bir esinti." },
    mood: { en: "Airy · Fresh · Luminous", tr: "Ferah · Taze · Işıltılı" },
    notes: { en: "Turkish Tea · Rose of Isparta · Vetiver", tr: "Türk Çayı · Isparta Gülü · Vetiver" }
  },
  {
    id: "echo", name: "Écho d’Anatolia", collection: "wanderer", color: "#563423", diffuser: true,
    quote: { en: "Stories carried by the land.", tr: "Toprağın taşıdığı hikayeler." },
    mood: { en: "Warmth · Textured · Soulful", tr: "Sıcaklık · Katmanlı · Manevi" },
    notes: { en: "Fig · Ambered Honey · Musk", tr: "İncir · Kehribarlı Bal · Misk" }
  }
];

/* ---------- 3. Shared UI strings ---------- */
const UI = {
  en: {
    skip: "Skip to content", origins: "Origins", collections: "Collections", find: "Find your scent",
    rituals: "Rituals & Notes", menu: "Open menu", menuWord: "Menu", close: "Close menu", closeImg: "Close", enlarge: "Enlarge guide", priceSoon: "Price coming soon", priceWas: "Original price", priceNow: "Price", off: "off", lang: "Language",
    tagline: "Eastern tea origins, translated into scent.", explore: "Explore", connect: "Connect",
    legal: "Information", terms: "Terms of Sale", privacy: "Privacy Policy", shipping: "Shipping & Returns",
    contact: "Contact", city: "Istanbul", collectionLabel: "Collection", available: "Sachet &amp; Reed Diffuser<br>(First Edition)",
    soon: "Sachet only", pause: "Pause video", play: "Play video", replay: "Replay video"
  },
  tr: {
    skip: "İçeriğe geç", origins: "Köken", collections: "Koleksiyonlar", find: "Kokunu Bul",
    rituals: "Ritüeller & Notlar", menu: "Menüyü aç", menuWord: "Menü", close: "Menüyü kapat", closeImg: "Kapat", enlarge: "Rehberi büyüt", priceSoon: "Fiyat yakında", priceWas: "Eski fiyat", priceNow: "Fiyat", off: "off", lang: "Dil",
    tagline: "Doğu çay kültüründen, kokuya dönüştü.", explore: "Keşfet", connect: "Bağlantı",
    legal: "Bilgi", terms: "Satış Koşulları", privacy: "Gizlilik Politikası", shipping: "Kargo & İade",
    contact: "İletişim", city: "İstanbul", collectionLabel: "Koleksiyon", available: "Kese &amp; Difüzör<br>(First Edition)",
    soon: "Yalnızca kese", pause: "Videoyu durdur", play: "Videoyu oynat", replay: "Videoyu yeniden oynat"
  }
};

const PAGES = [
  { key: "origins", href: "origins.html" },
  { key: "collections", href: "collections.html" },
  { key: "find", href: "find-your-scent.html" },
  { key: "rituals", href: "rituals-and-notes.html" }
];

// Turkish is the default (2026-12-06); English only when chosen (EN button, ?lang=en or velisanti.com/en)
let LANG = "tr";
try { LANG = localStorage.getItem("velisanti-lang") === "en" ? "en" : "tr"; } catch (e) { /* storage blocked */ }
// ?lang=tr or ?lang=en in the URL (e.g. the QR code on the thank-you cards) wins and is remembered
try {
  const urlLang = new URLSearchParams(location.search).get("lang");
  if (urlLang === "tr" || urlLang === "en") {
    LANG = urlLang;
    localStorage.setItem("velisanti-lang", urlLang);
  }
} catch (e) { /* ignore */ }
const t = (k) => (UI[LANG] && UI[LANG][k]) || UI.en[k] || k;

function renderHeader() {
  const page = document.body.dataset.page;
  const link = (p) => `<a href="${p.href}"${page === p.key ? ' aria-current="page"' : ""}>${t(p.key)}</a>`;
  // EN / TR shown side by side; the current language is underlined
  const langSwitch = `
    <div class="lang" role="group" aria-label="${t("lang")}">
      <button type="button" data-lang="en" lang="en" aria-pressed="${LANG === "en"}">EN</button><span class="sep" aria-hidden="true"></span><button type="button" data-lang="tr" lang="tr" aria-pressed="${LANG === "tr"}">TR</button>
    </div>`;
  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="VELISANTI — Home"><span class="logo-full" aria-hidden="true"></span></a>
        <nav class="nav" aria-label="Primary">${PAGES.map(link).join("")}</nav>
        <div class="header-tools">
          ${langSwitch}
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${t("menu")}"><span class="menu-toggle__label" aria-hidden="true">${t("menuWord")}</span><span class="menu-toggle__lines"></span></button>
        </div>
      </div>`;
  }
  let menu = document.getElementById("mobile-menu");
  if (!menu) { menu = document.createElement("div"); menu.id = "mobile-menu"; document.body.appendChild(menu); }
  menu.className = "mobile-menu";
  menu.setAttribute("role", "dialog");
  menu.setAttribute("aria-modal", "true");
  menu.setAttribute("aria-label", "Menu");
  menu.innerHTML = `
    <div class="mobile-menu__top">
      <a class="brand" href="index.html" aria-label="VELISANTI — Home"><span class="wordmark" aria-hidden="true"></span></a>
      <button class="mobile-menu__close" type="button" aria-label="${t("close")}">×</button>
    </div>
    <nav aria-label="Mobile">${PAGES.map(link).join("")}</nav>
    <div class="mobile-menu__foot"><span class="italic">Scented Memories.</span>${langSwitch}</div>`;
}

function socialLinks() {
  const ext = 'target="_blank" rel="noopener"';
  const items = [
    ["instagram", "Instagram", INSTAGRAM, ext],
    ["tiktok", "TikTok", TIKTOK, ext],
    ["facebook", "Facebook", FACEBOOK, ext],
    ["email", "Email", EMAIL ? `mailto:${EMAIL}` : "rituals-and-notes.html#contact", ""]
  ];
  return items
    .filter(([, , href]) => href)
    .map(([key, label, href, attrs]) => `<li><a href="${href}" ${attrs} aria-label="${label}">${ICONS[key]}</a></li>`)
    .join("");
}

function renderFooter() {
  const footer = document.querySelector("[data-site-footer]");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-mark"><span class="mark" role="img" aria-label="VELISANTI"></span></div>
        <div><h2>${t("explore")}</h2><ul>${PAGES.map((p) => `<li><a href="${p.href}">${t(p.key)}</a></li>`).join("")}</ul></div>
        <div><h2>${t("connect")}</h2><ul>
          <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram — @velisanti.scent</a></li>
          <li><a href="mailto:${EMAIL}">Email — ${EMAIL}</a></li>
        </ul><ul class="footer-social footer-social--connect">${socialLinks()}</ul></div>
        <!-- Information (terms, privacy, shipping) is left out until the legal pages are ready -->
        <div class="footer-side">
          <ul class="footer-social">${socialLinks()}</ul>
          <p class="footer-sign"><span class="sig">Scented Memories.</span><span class="copy">© 2026 VELISANTI</span><a class="footer-legal" href="privacy.html">${t("privacy")}</a></p>
        </div>
      </div>
    </div>`;
}

/* ---------- 4. Language ---------- */
function applyLanguage() {
  document.documentElement.lang = LANG;
  const dict = window.VELI_TR || {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const key = el.dataset.i18n;
    el.innerHTML = LANG === "tr" && dict[key] ? dict[key] : el.dataset.en;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    if (el.dataset.altEn === undefined) el.dataset.altEn = el.alt;
    const key = el.dataset.i18nAlt;
    el.alt = LANG === "tr" && dict[key] ? dict[key] : el.dataset.altEn;
  });
  document.querySelectorAll("img[data-src-tr]").forEach((img) => {
    if (!img.dataset.srcEn) img.dataset.srcEn = img.getAttribute("src");
    img.src = LANG === "tr" ? img.dataset.srcTr : img.dataset.srcEn;
  });
  const titleKey = document.body.dataset.titleKey;
  if (titleKey) {
    if (!document.body.dataset.titleEn) document.body.dataset.titleEn = document.title;
    document.title = LANG === "tr" && dict[titleKey] ? dict[titleKey] : document.body.dataset.titleEn;
  }
}

/* ---------- 4b. New Year free-shipping bar (2026-12-23) ----------
   Shows on every page until 28 Dec 23:59 Istanbul time (the end of the first ad wave), then switches itself off.
   Shopier's free-shipping minimum was lowered to 1 TL for the same period: set it back to 1.250 TL after.
   Preview: ?promo shows the bar even after the end date. */
const PROMO_END = Date.parse("2026-12-29T00:00:00+03:00");
const PROMO_ON = Date.now() < PROMO_END || (() => { try { return new URLSearchParams(location.search).has("promo"); } catch (e) { return false; } })();
const PROMO_TEXT = {
  en: { lead: "New Year special", tag: "Free shipping", until: "until 28.12", cta: "Shop now" },
  tr: { lead: "Yılbaşına özel", tag: "Ücretsiz kargo", until: "28.12'ye kadar", cta: "Keşfet" }
};
// shipping lines on the product pages say the same thing while the offer runs
const PROMO_SHIP = {
  en: { "ship.freeShort": "New Year special · Free shipping on all orders",
        "ship.free": "New Year special: every order ships free until 28.12.",
        "find.shipText": "All orders are placed and paid securely through Shopier. New Year special: every order ships free until 28.12." },
  tr: { "ship.freeShort": "Yılbaşına özel · Tüm siparişlerde ücretsiz kargo",
        "ship.free": "Yılbaşına özel: 28.12'ye kadar tüm siparişlerde kargo ücretsizdir.",
        "find.shipText": "Tüm siparişler Shopier üzerinden güvenle verilir ve ödenir. Yılbaşına özel: 28.12'ye kadar tüm siparişlerde kargo ücretsizdir." }
};
const GIFT_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.5" y="9" width="17" height="11.5" rx="1"/><path d="M2.5 9h19v-3h-19zM12 6v14.5M12 6c-1.5-3-5-3.4-5-1.2C7 6 9.5 6 12 6zm0 0c1.5-3 5-3.4 5-1.2C17 6 14.5 6 12 6z"/></svg>';

function renderPromo() {
  let bar = document.querySelector(".promo-bar");
  if (!PROMO_ON) { if (bar) bar.remove(); document.documentElement.classList.remove("has-promo"); return; }
  const p = PROMO_TEXT[LANG] || PROMO_TEXT.en;
  if (!bar) {
    bar = document.createElement("a");
    const skip = document.querySelector(".skip-link");
    if (skip) skip.after(bar); else document.body.prepend(bar);
  }
  bar.className = "promo-bar";
  bar.href = "find-your-scent.html";
  bar.innerHTML = `
    <span class="promo-bar__inner">
      <span class="promo-bar__icon">${GIFT_ICON}</span>
      <span class="promo-bar__lead">${p.lead}</span>
      <span class="promo-bar__tag">${p.tag}</span>
      <span class="promo-bar__until">${p.until}</span>
      <span class="promo-bar__cta">${p.cta} <span aria-hidden="true">→</span></span>
    </span>`;
  document.documentElement.classList.add("has-promo");
}

function applyPromoText() {
  if (!PROMO_ON) return;
  const lines = PROMO_SHIP[LANG] || PROMO_SHIP.en;
  Object.keys(lines).forEach((key) => {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => { el.innerHTML = lines[key]; });
  });
}

function setLanguage(lang) {
  LANG = lang;
  try { localStorage.setItem("velisanti-lang", lang); } catch (e) { /* ignore */ }
  renderPromo(); renderHeader(); renderFooter(); bindHeader();
  applyLanguage(); applyPromoText(); renderScents(); renderPrices(); applyShopLinks(); observeReveals();
}

/* ---------- 5. Scent rendering ---------- */
function scentCard(s, variant, i) {
  const img = `assets/img/scent-${s.id}.webp`;
  const coll = COLLECTIONS[s.collection][LANG];
  const delay = `style="--d:${i * 120}ms"`;
  if (variant === "name") {
    return `<article class="scent-card reveal" ${delay}>
      <div class="media"><img src="${img}" alt="${s.name} scent card" width="1000" height="1250" loading="lazy"></div>
      <h3 class="h3 scent-card__name">${s.name}</h3>
      <p class="scent-card__coll">${coll}</p>
    </article>`;
  }
  if (variant === "full") { // Collections page: name, its colour bar, the line, and the three notes one per line
    const notes = s.notes[LANG].split(" · ").map((n) => `<span>${n}</span>`).join("");
    return `<article class="scent-card reveal" ${delay}>
      <div class="media"><img src="${img}" alt="${s.name} scent card" width="1000" height="1250" loading="lazy"></div>
      <h3 class="h3 scent-card__name">${s.name}</h3>
      <span class="scent-card__bar" style="background:${s.color}" aria-hidden="true"></span>
      <p class="scent-card__quote">“${s.quote[LANG]}”</p>
      <p class="scent-card__meta">${notes}</p>
    </article>`;
  }
  // row (product pages)
  const badge = variant === "row-diffuser"
    ? (s.diffuser ? `<span class="badge">${t("available")}</span>` : `<span class="badge badge--quiet">${t("soon")}</span>`)
    : "";
  return `<li class="scent-row${badge ? " scent-row--badge" : ""} reveal" ${delay}>
      <div class="scent-row__thumb"><img src="${img}" alt="" width="1000" height="1250" loading="lazy"></div>
      <p class="scent-row__name" style="margin:0">${s.name}<span class="scent-row__coll">${coll}</span></p>
      <p class="scent-row__notes" style="margin:0"><span class="mood">${s.mood[LANG]}</span>${s.notes[LANG].split(" · ").map((n) => `<span class="note">${n}</span>`).join('<span class="dot"> · </span>')}</p>
      ${badge}
    </li>`;
}

function renderScents() {
  document.querySelectorAll("[data-scents]").forEach((el) => {
    const filter = el.dataset.scents;
    const variant = el.dataset.variant || "name";
    const list = SCENTS.filter((s) => filter === "all" || (filter === "diffuser" ? s.diffuser : s.collection === filter));
    el.innerHTML = list.map((s, i) => scentCard(s, variant, i)).join("");
  });
}

/* Price line: sale price, then the original struck through. The discount is a small
   round seal ("20% OFF") on the top-right corner of the product's picture. */
function renderPrices() {
  const fmt = (n) => "₺" + Number(n).toLocaleString(LANG === "tr" ? "tr-TR" : "en-US");
  document.querySelectorAll("[data-price]").forEach((el) => {
    const p = PRICES[el.dataset.price] || {};
    // where the discount ribbon goes: on the picture (Find your scent), or beside the words (Sets page)
    const media = el.closest(".s-item")?.querySelector(".s-info") || el.closest(".pd-text") || el.closest(".f-piece")?.querySelector(".media");
    media?.querySelector(".sale-tag")?.remove();
    if (p.now == null) { el.innerHTML = `<span class="price__soon">${t("priceSoon")}</span>`; return; }
    if (p.was && p.was > p.now) {
      const off = p.off || Math.round((1 - p.now / p.was) * 100); // the stated discount, as on the product images
      el.innerHTML = `<span class="price__now"><span class="visually-hidden">${t("priceNow")} </span>${fmt(p.now)}</span>`
        + `<s class="price__was"><span class="visually-hidden">${t("priceWas")} </span>${fmt(p.was)}</s>`;
      media?.insertAdjacentHTML("beforeend", `<span class="sale-tag"><b>${off}%</b><span>${t("off")}</span></span>`);
    } else {
      el.innerHTML = `<span class="price__now">${fmt(p.now)}</span>`;
    }
  });
}

function applyShopLinks() {
  document.querySelectorAll("[data-shop]").forEach((a) => {
    const url = SHOPIER[a.dataset.shop];
    a.href = url || INSTAGRAM;
    a.target = "_blank";
    a.rel = "noopener";
    if (url) a.addEventListener("click", () => trackShopClick(a.dataset.shop));
  });
  document.querySelectorAll("[data-legal]").forEach((a) => {
    a.addEventListener("click", (e) => e.preventDefault());
    a.setAttribute("aria-disabled", "true");
    a.title = "Coming soon";
  });
}

/* ---------- 6. Motion & interaction ---------- */
let revealObserver;
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-visible")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  }
  items.forEach((el) => revealObserver.observe(el));
}

function bindHeader() {
  const header = document.querySelector(".site-header");
  const menu = document.getElementById("mobile-menu");
  if (header) header.dataset.tone = document.body.dataset.headerTone || "dark";
  const onScroll = () => header && header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.removeEventListener("scroll", window.__veliScroll || (() => {}));
  window.__veliScroll = onScroll;
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".menu-toggle");
  const closeBtn = menu && menu.querySelector(".mobile-menu__close");
  const open = () => {
    menu.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = ""; toggle.focus();
  };
  if (toggle && menu) {
    toggle.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = menu.querySelectorAll("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.addEventListener("click", () => { if (b.dataset.lang !== LANG) setLanguage(b.dataset.lang); });
  });
}

/* Act II film: plays once when it comes into view, mists over as it ends,
   then the line fades in. The button pauses / resumes, and replays after the end.
   With reduced motion the last frame is shown misted straight away. */
function bindFilm() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-film]").forEach((section) => {
    const video = section.querySelector("video");
    const btn = section.querySelector("[data-film-toggle]");
    if (!video) return;
    let started = false, ended = false, userPaused = false;
    const MIST_LEAD = 0.9; // seconds before the end that the mist begins

    // Closing line types itself out, letter by letter, once the picture has faded.
    const line = section.querySelector(".act2__line");
    let typed = false, timers = [];
    const typeLine = () => {
      if (!line) return;
      // rebuild from the current text (language may have changed): one span per character, <br> kept
      const frag = document.createDocumentFragment(), chars = [];
      line.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          for (const c of node.textContent) {
            const s = document.createElement("span"); s.className = "ch"; s.textContent = c;
            frag.appendChild(s); chars.push(s);
          }
        } else if (node.nodeName === "BR") frag.appendChild(document.createElement("br"));
        else if (!node.classList || !node.classList.contains("caret")) {
          for (const c of node.textContent) {
            const s = document.createElement("span"); s.className = "ch"; s.textContent = c;
            frag.appendChild(s); chars.push(s);
          }
        }
      });
      const caret = document.createElement("span"); caret.className = "caret"; caret.setAttribute("aria-hidden", "true");
      frag.appendChild(caret);
      line.replaceChildren(frag);
      if (reduce) { chars.forEach((c) => c.classList.add("on")); caret.classList.add("off"); return; }
      const start = 900, total = 2200, step = total / chars.length;
      chars.forEach((c, i) => timers.push(setTimeout(() => c.classList.add("on"), start + i * step)));
      timers.push(setTimeout(() => caret.classList.add("off"), start + total + 1400));
    };
    const resetLine = () => {
      timers.forEach(clearTimeout); timers = [];
      if (line) line.querySelectorAll(".ch").forEach((c) => c.classList.remove("on"));
    };
    const mist = (on) => {
      section.classList.toggle("is-misted", on);
      if (on && !typed) { typed = true; typeLine(); }
      if (!on) { typed = false; resetLine(); }
    };
    const sync = () => {
      if (!btn) return;
      const state = ended ? "ended" : video.paused ? "paused" : "playing";
      btn.dataset.state = state;
      btn.setAttribute("aria-label", state === "ended" ? t("replay") : state === "paused" ? t("play") : t("pause"));
    };
    const showEnd = () => {
      const go = () => { video.currentTime = Math.max(0, video.duration - 0.05); ended = true; mist(true); sync(); };
      video.readyState >= 1 ? go() : video.addEventListener("loadedmetadata", go, { once: true });
    };

    video.addEventListener("timeupdate", () => {
      if (video.duration && video.duration - video.currentTime < MIST_LEAD) mist(true);
    });
    video.addEventListener("ended", () => { ended = true; mist(true); sync(); });
    video.addEventListener("play", () => {
      sync();
      // safety net for phone browsers that never report the end of the film: mist over on a timer
      const left = (video.duration || 5) - video.currentTime;
      clearTimeout(video._mistTimer);
      video._mistTimer = setTimeout(() => { if (!video.paused || video.ended) { ended = true; mist(true); sync(); } }, Math.max(0, left - MIST_LEAD) * 1000 + 300);
    });
    video.addEventListener("pause", () => clearTimeout(video._mistTimer));
    video.addEventListener("pause", sync);

    if (reduce || !("IntersectionObserver" in window)) showEnd();
    else {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          if (!ended && !userPaused) { started = true; video.play().catch(showEnd); }
        } else if (started && !video.paused) video.pause();
      }, { threshold: 0.5 }).observe(section);
    }

    if (btn) btn.addEventListener("click", () => {
      if (ended) {
        ended = false; userPaused = false; mist(false);
        video.currentTime = 0; video.play().catch(showEnd);
      } else if (video.paused) { userPaused = false; video.play().catch(() => {}); }
      else { userPaused = true; video.pause(); }
    });
    sync();
  });
}

/* Tabs (Rituals & Notes — How to use): click or arrow keys switch panels */
function bindTabs() {
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    // a link like rituals-and-notes.html#sachet opens that tab (panel id "panel-sachet")
    const fromHash = tabs.find((t) => "#" + t.getAttribute("aria-controls").replace("panel-", "") === location.hash);
    if (fromHash) { select(fromHash); (root.closest("section") || root).scrollIntoView({ block: "start" }); }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
        else if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
        else if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  });
}

/* Click-to-enlarge: any [data-zoom] button opens its image in a full-screen dialog.
   Closes on the × button, a click anywhere, or Esc (native <dialog>). */
function bindZoom() {
  const buttons = document.querySelectorAll("[data-zoom]");
  if (!buttons.length) return;
  const dlg = document.createElement("dialog");
  dlg.className = "zoom";
  dlg.innerHTML = `<button class="zoom__close" type="button" aria-label="${t("closeImg")}">×</button><img alt="">`;
  document.body.appendChild(dlg);
  const big = dlg.querySelector("img");
  buttons.forEach((b) => b.setAttribute("aria-label", t("enlarge")));
  buttons.forEach((b) => b.addEventListener("click", () => {
    const img = b.querySelector("img");
    big.src = img.currentSrc || img.src; big.alt = img.alt;
    dlg.dataset.size = b.closest(".custom-grid") ? "small" : ""; // tassel & charm sheets open a little smaller
    dlg.showModal();
  }));
  dlg.addEventListener("click", () => dlg.close());
}

document.documentElement.classList.add("js");
// Preview helper: ?fullpage renders the whole page at a fixed screen height (for full-page screenshots).
if (new URLSearchParams(location.search).has("fullpage")) {
  document.documentElement.style.setProperty("--screen", "900px");
  document.documentElement.classList.remove("js");
}
document.addEventListener("DOMContentLoaded", () => {
  renderPromo(); renderHeader(); renderFooter(); bindHeader();
  applyLanguage(); applyPromoText(); renderScents(); renderPrices(); applyShopLinks();
  observeReveals(); bindFilm(); bindTabs(); bindZoom();
});
