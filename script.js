"use strict";

/* ---------- Data ---------- */
const PRODUCT = { id: "soundpulse-x2", name: "SoundPulse X2 Headphones", price: 2499 };

const COLOURS = {
  Black: { main: "#1f2430", dark: "#0d1017", accent: "#4f46e5", swatch: "#1f2430" },
  White: { main: "#f3f4f7", dark: "#c9ceda", accent: "#4f46e5", swatch: "#f3f4f7" },
  Blue:  { main: "#2f5bea", dark: "#1a3aa8", accent: "#ffd166", swatch: "#2f5bea" }
};

const VIEWS = [
  { id: "front",  label: "Front view" },
  { id: "side",   label: "Side view" },
  { id: "detail", label: "Controls close-up" },
  { id: "case",   label: "Travel case" }
];

const RELATED = [
  { id: "pulse-watch",  name: "PulseFit S3 Smartwatch",        price: 1799, rating: 4.6, reviews: 842,  type: "watch",   color: "#4f46e5" },
  { id: "boom-speaker", name: "BoomBox Mini Bluetooth Speaker", price: 999,  rating: 4.7, reviews: 1530, type: "speaker", color: "#ff6a3d" },
  { id: "buds-air",     name: "AirBuds Pro True Wireless",      price: 1299, rating: 4.5, reviews: 976,  type: "buds",    color: "#12a150" },
  { id: "power-20k",    name: "VoltMax 20,000mAh Power Bank",   price: 649,  rating: 4.8, reviews: 2104, type: "power",   color: "#0ea5e9" }
];

const REVIEWS = [
  { name: "Thando M.",  initials: "TM", rating: 5, date: "12 Nov 2026", title: "Best ANC at this price",    text: "I commute daily and the noise cancelling blocks out almost everything. Battery easily lasts me two weeks of travel." },
  { name: "Pieter V.",  initials: "PV", rating: 5, date: "28 Oct 2026", title: "Comfortable all day",        text: "I wear these for 6+ hours working from home and they never get sore. Sound is warm with punchy bass." },
  { name: "Aisha K.",   initials: "AK", rating: 4, date: "03 Oct 2026", title: "Great, minor app wish",      text: "Excellent sound and call quality. Would love a built-in equaliser, but otherwise really happy." },
  { name: "Lwazi D.",   initials: "LD", rating: 5, date: "19 Sep 2026", title: "Multipoint is a game changer", text: "I switch between laptop and phone seamlessly. Delivery to Durban took two days." }
];
const BREAKDOWN = [ [5, 86], [4, 10], [3, 3], [2, 1], [1, 0] ];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = n => "R" + n.toLocaleString("en-US");
const svgUri = svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

/* ---------- Product illustrations (inline SVG, no external images) ---------- */
function headphoneSVG(view, c) {
  const bg = `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f8"/><stop offset="1" stop-color="#d9def0"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/><circle cx="300" cy="300" r="260" fill="url(#glow)"/>`;
  let body = "";

  if (view === "front") {
    body = `
      <ellipse cx="300" cy="520" rx="190" ry="18" fill="#000" opacity=".08"/>
      <path d="M155 340 C155 90 445 90 445 340" fill="none" stroke="${c.main}" stroke-width="30" stroke-linecap="round"/>
      <path d="M175 330 C175 130 425 130 425 330" fill="none" stroke="${c.dark}" stroke-width="8" stroke-linecap="round" opacity=".5"/>
      <rect x="105" y="300" width="100" height="190" rx="48" fill="${c.main}"/>
      <rect x="95"  y="320" width="38" height="150" rx="19" fill="${c.dark}"/>
      <rect x="395" y="300" width="100" height="190" rx="48" fill="${c.main}"/>
      <rect x="467" y="320" width="38" height="150" rx="19" fill="${c.dark}"/>
      <circle cx="165" cy="395" r="16" fill="${c.accent}" opacity=".9"/>
      <circle cx="435" cy="395" r="16" fill="${c.accent}" opacity=".9"/>`;
  } else if (view === "side") {
    body = `
      <ellipse cx="300" cy="530" rx="170" ry="16" fill="#000" opacity=".08"/>
      <path d="M300 120 C170 120 130 230 150 300" fill="none" stroke="${c.main}" stroke-width="34" stroke-linecap="round"/>
      <ellipse cx="320" cy="340" rx="150" ry="175" fill="${c.dark}"/>
      <ellipse cx="305" cy="335" rx="138" ry="162" fill="${c.main}"/>
      <ellipse cx="305" cy="335" rx="98" ry="120" fill="${c.dark}" opacity=".35"/>
      <ellipse cx="305" cy="335" rx="62" ry="78" fill="${c.main}"/>
      <text x="305" y="345" text-anchor="middle" font-family="Arial" font-weight="800" font-size="28" fill="${c.accent}">X2</text>
      <circle cx="305" cy="470" r="8" fill="${c.accent}"/>`;
  } else if (view === "detail") {
    body = `
      <rect x="120" y="120" width="360" height="360" rx="180" fill="${c.main}"/>
      <rect x="150" y="150" width="300" height="300" rx="150" fill="${c.dark}" opacity=".35"/>
      <circle cx="300" cy="250" r="44" fill="${c.dark}"/>
      <circle cx="300" cy="250" r="30" fill="${c.main}"/>
      <path d="M292 238 l22 12 -22 12z" fill="${c.accent}"/>
      <rect x="230" y="318" width="50" height="26" rx="13" fill="${c.dark}"/>
      <rect x="320" y="318" width="50" height="26" rx="13" fill="${c.dark}"/>
      <text x="255" y="337" text-anchor="middle" font-family="Arial" font-weight="800" font-size="18" fill="${c.accent}">&#8722;</text>
      <text x="345" y="337" text-anchor="middle" font-family="Arial" font-weight="800" font-size="18" fill="${c.accent}">+</text>
      <rect x="262" y="390" width="76" height="26" rx="13" fill="#0d1017"/>
      <rect x="276" y="398" width="48" height="10" rx="5" fill="#555c6c"/>`;
  } else {
    body = `
      <ellipse cx="300" cy="500" rx="200" ry="16" fill="#000" opacity=".08"/>
      <rect x="130" y="170" width="340" height="310" rx="110" fill="${c.dark}"/>
      <rect x="146" y="186" width="308" height="278" rx="96" fill="${c.main}"/>
      <path d="M160 325 H440" stroke="${c.dark}" stroke-width="6" stroke-dasharray="10 8" opacity=".7"/>
      <rect x="268" y="300" width="64" height="48" rx="14" fill="${c.dark}"/>
      <circle cx="300" cy="324" r="8" fill="${c.accent}"/>
      <text x="300" y="420" text-anchor="middle" font-family="Arial" font-weight="800" font-size="30" letter-spacing="4" fill="${c.accent}">SOUNDPULSE</text>
      <path d="M230 170 C230 120 370 120 370 170" fill="none" stroke="${c.dark}" stroke-width="16" stroke-linecap="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">${bg}${body}</svg>`;
}

function relatedSVG(type, color) {
  const shapes = {
    watch: `<rect x="240" y="90" width="120" height="90" rx="20" fill="#2b2f3a"/><rect x="240" y="420" width="120" height="90" rx="20" fill="#2b2f3a"/>
            <rect x="200" y="170" width="200" height="260" rx="60" fill="#161a23"/><rect x="216" y="188" width="168" height="224" rx="46" fill="${color}"/>
            <text x="300" y="320" text-anchor="middle" font-family="Arial" font-weight="800" font-size="52" fill="#fff">10:09</text>
            <rect x="400" y="260" width="14" height="50" rx="6" fill="#2b2f3a"/>`,
    speaker: `<rect x="170" y="190" width="260" height="230" rx="70" fill="#1f2430"/><rect x="185" y="205" width="230" height="200" rx="58" fill="${color}"/>
              <circle cx="300" cy="305" r="62" fill="#1f2430"/><circle cx="300" cy="305" r="38" fill="#2f3646"/><circle cx="300" cy="305" r="12" fill="${color}"/>
              <circle cx="240" cy="225" r="6" fill="#fff"/><circle cx="360" cy="225" r="6" fill="#fff"/>`,
    buds: `<rect x="130" y="240" width="340" height="190" rx="90" fill="#f3f4f7"/><rect x="130" y="240" width="340" height="190" rx="90" fill="none" stroke="#c9ceda" stroke-width="4"/>
           <path d="M130 320 H470" stroke="#c9ceda" stroke-width="4"/><circle cx="300" cy="330" r="12" fill="${color}"/>
           <circle cx="240" cy="190" r="38" fill="#fff" stroke="#c9ceda" stroke-width="4"/><rect x="226" y="205" width="22" height="70" rx="11" fill="#fff" stroke="#c9ceda" stroke-width="4"/>
           <circle cx="360" cy="190" r="38" fill="#fff" stroke="#c9ceda" stroke-width="4"/><rect x="352" y="205" width="22" height="70" rx="11" fill="#fff" stroke="#c9ceda" stroke-width="4"/>`,
    power: `<rect x="190" y="110" width="220" height="380" rx="40" fill="#1f2430"/><rect x="204" y="124" width="192" height="352" rx="30" fill="${color}"/>
            <rect x="262" y="145" width="76" height="14" rx="7" fill="#1f2430"/>
            <g fill="#fff"><rect x="236" y="250" width="128" height="14" rx="7" opacity=".9"/><rect x="236" y="285" width="128" height="14" rx="7" opacity=".6"/><rect x="236" y="320" width="128" height="14" rx="7" opacity=".3"/></g>
            <text x="300" y="430" text-anchor="middle" font-family="Arial" font-weight="800" font-size="26" fill="#fff">20K</text>`
  };
  return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f8"/><stop offset="1" stop-color="#d9def0"/></linearGradient></defs>
    <rect width="600" height="600" fill="url(#g)"/>${shapes[type]}</svg>`);
}

/* ---------- State ---------- */
let currentColour = "Black";
let currentView = "front";
let qty = 1;
const MAX_QTY = 10;
let cart = [];
try { cart = JSON.parse(localStorage.getItem("volthub-cart")) || []; } catch (e) { cart = []; }

/* ---------- Gallery ---------- */
const mainImage = $("#mainImage");
const thumbsEl = $("#thumbs");

function renderThumbs() {
  thumbsEl.innerHTML = "";
  VIEWS.forEach(v => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "thumb" + (v.id === currentView ? " active" : "");
    b.setAttribute("aria-label", v.label);
    b.dataset.view = v.id;
    b.innerHTML = `<img alt="${v.label}" src="${svgUri(headphoneSVG(v.id, COLOURS[currentColour]))}">`;
    thumbsEl.appendChild(b);
  });
}

function setMainImage(animate = true) {
  const src = svgUri(headphoneSVG(currentView, COLOURS[currentColour]));
  const label = VIEWS.find(v => v.id === currentView).label;
  const apply = () => {
    mainImage.src = src;
    mainImage.alt = `SoundPulse X2 in ${currentColour}, ${label.toLowerCase()}`;
    mainImage.classList.remove("fade");
  };
  if (animate) { mainImage.classList.add("fade"); setTimeout(apply, 150); } else apply();
}

thumbsEl.addEventListener("click", e => {
  const btn = e.target.closest(".thumb");
  if (!btn) return;
  currentView = btn.dataset.view;
  $$(".thumb").forEach(t => t.classList.toggle("active", t === btn));
  setMainImage();
});

/* ---------- Colour selector ---------- */
const coloursEl = $("#colours");
Object.entries(COLOURS).forEach(([name, c]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "colour" + (name === currentColour ? " active" : "");
  b.setAttribute("role", "radio");
  b.setAttribute("aria-checked", name === currentColour);
  b.setAttribute("aria-label", name);
  b.title = name;
  b.dataset.colour = name;
  b.innerHTML = `<span style="background:${c.swatch}"></span>`;
  coloursEl.appendChild(b);
});

coloursEl.addEventListener("click", e => {
  const btn = e.target.closest(".colour");
  if (!btn) return;
  currentColour = btn.dataset.colour;
  $$(".colour").forEach(c => {
    const on = c === btn;
    c.classList.toggle("active", on);
    c.setAttribute("aria-checked", on);
  });
  $("#colourName").textContent = currentColour;
  renderThumbs();
  setMainImage();
});

/* ---------- Quantity ---------- */
const qtyInput = $("#qtyInput");
function updateQty(n) {
  qty = Math.min(MAX_QTY, Math.max(1, n));
  qtyInput.value = qty;
  $("#qtyMinus").disabled = qty === 1;
  $("#qtyPlus").disabled = qty === MAX_QTY;
}
$("#qtyMinus").addEventListener("click", () => updateQty(qty - 1));
$("#qtyPlus").addEventListener("click", () => updateQty(qty + 1));

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Cart ---------- */
function saveCart() {
  try { localStorage.setItem("volthub-cart", JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
}

function addToCart(item, quantity) {
  const key = item.id + "|" + (item.colour || "");
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + quantity);
  else cart.push({ ...item, key, qty: quantity });
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = $("#cartCount");
  countEl.textContent = count;
  countEl.classList.add("bump");
  setTimeout(() => countEl.classList.remove("bump"), 200);

  const list = $("#cartItems");
  if (!cart.length) {
    list.innerHTML = `<p class="empty">Your cart is empty.</p>`;
  } else {
    list.innerHTML = cart.map(i => `
      <div class="cart-item" data-key="${i.key}">
        <img src="${i.img}" alt="">
        <div class="cart-item-info">
          <h4>${i.name}</h4>
          ${i.colour ? `<small>Colour: ${i.colour}</small>` : ""}
          <div class="cart-item-row">
            <div class="mini-qty">
              <button data-act="dec" aria-label="Decrease">&minus;</button>
              <span>${i.qty}</span>
              <button data-act="inc" aria-label="Increase">+</button>
            </div>
            <strong>${money(i.price * i.qty)}</strong>
          </div>
          <button class="remove" data-act="remove">Remove</button>
        </div>
      </div>`).join("");
  }
  $("#cartTotal").textContent = money(cart.reduce((s, i) => s + i.price * i.qty, 0));
}

$("#cartItems").addEventListener("click", e => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const key = btn.closest(".cart-item").dataset.key;
  const item = cart.find(i => i.key === key);
  if (!item) return;
  if (btn.dataset.act === "inc") item.qty = Math.min(MAX_QTY, item.qty + 1);
  if (btn.dataset.act === "dec") item.qty = Math.max(1, item.qty - 1);
  if (btn.dataset.act === "remove") cart = cart.filter(i => i.key !== key);
  saveCart();
  renderCart();
});

function mainItem() {
  return {
    id: PRODUCT.id, name: PRODUCT.name, price: PRODUCT.price, colour: currentColour,
    img: svgUri(headphoneSVG("front", COLOURS[currentColour]))
  };
}

$("#addToCart").addEventListener("click", () => {
  addToCart(mainItem(), qty);
  toast(`Added ${qty} x ${PRODUCT.name} (${currentColour}) to cart`);
});

$("#buyNow").addEventListener("click", () => {
  addToCart(mainItem(), qty);
  openCart();
  toast("Ready to checkout");
});

/* Drawer */
const drawer = $("#drawer");
const overlay = $("#overlay");
function openCart() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}
function closeCart() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
}
$("#cartBtn").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
$("#clearCart").addEventListener("click", () => { cart = []; saveCart(); renderCart(); });
$("#checkout").addEventListener("click", () => {
  if (!cart.length) return toast("Your cart is empty");
  toast("Demo store: checkout is not connected");
});

/* ---------- Tabs ---------- */
const tabs = $$(".tab");
function activateTab(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    const panel = $("#" + t.getAttribute("aria-controls"));
    panel.classList.toggle("active", on);
    panel.hidden = !on;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", e => {
    let next = null;
    if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
    if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
    if (next) { next.focus(); activateTab(next); }
  });
});
$("#reviewsLink").addEventListener("click", () => activateTab($("#tab-reviews")));

/* ---------- Reviews ---------- */
$("#bars").innerHTML = BREAKDOWN.map(([star, pct]) =>
  `<div class="bar-row"><span>${star} &#9733;</span><div class="bar"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>`
).join("");

const starsHTML = n => `<span style="color:var(--star)">${"&#9733;".repeat(n)}</span><span style="color:#d5dae4">${"&#9733;".repeat(5 - n)}</span>`;
$("#reviewList").innerHTML = REVIEWS.map(r => `
  <article class="review">
    <div class="review-head">
      <div class="avatar">${r.initials}</div>
      <div><strong>${r.name}</strong> <span class="verified">&#10003; Verified purchase</span><br><small>${r.date}</small></div>
    </div>
    <div>${starsHTML(r.rating)}</div>
    <h4>${r.title}</h4>
    <p>${r.text}</p>
  </article>`).join("");

/* ---------- Related products ---------- */
const grid = $("#relatedGrid");
grid.innerHTML = RELATED.map(p => `
  <article class="card" data-name="${p.name.toLowerCase()}">
    <img src="${relatedSVG(p.type, p.color)}" alt="${p.name}" loading="lazy">
    <div class="card-body">
      <h3>${p.name}</h3>
      <div class="card-rating"><span class="star">&#9733;</span> ${p.rating} <span>(${p.reviews.toLocaleString("en-US")})</span></div>
      <div class="card-price">${money(p.price)}</div>
      <button type="button" data-id="${p.id}">Add to Cart</button>
    </div>
  </article>`).join("");

grid.addEventListener("click", e => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const p = RELATED.find(r => r.id === btn.dataset.id);
  addToCart({ id: p.id, name: p.name, price: p.price, colour: "", img: relatedSVG(p.type, p.color) }, 1);
  toast(`Added ${p.name} to cart`);
});

/* ---------- Search ---------- */
function runSearch() {
  const q = $("#searchInput").value.trim().toLowerCase();
  let visible = 0;
  $$(".card", grid).forEach(card => {
    const show = !q || card.dataset.name.includes(q);
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });
  $("#noResults").hidden = visible > 0;
  if (q) $(".related").scrollIntoView({ behavior: "smooth" });
}
$("#searchForm").addEventListener("submit", e => { e.preventDefault(); runSearch(); });
$("#searchInput").addEventListener("input", runSearch);

/* ---------- Init ---------- */
renderThumbs();
setMainImage(false);
updateQty(1);
renderCart();
