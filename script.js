const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const mapPopup = document.querySelector("#mapPopup");
const mapCard = document.querySelector("#mapCard");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const searchStatus = document.querySelector("#searchStatus");
const cropFilter = document.querySelector("#cropFilter");
const priceFilter = document.querySelector("#priceFilter");
const distanceFilter = document.querySelector("#distanceFilter");
const resetFilters = document.querySelector("#resetFilters");
const refreshPrices = document.querySelector("#refreshPrices");
const clearPosts = document.querySelector("#clearPosts");
const languageSelect = document.querySelector("#languageSelect");
const heroMetrics = document.querySelector("#heroMetrics");
const featuredGrid = document.querySelector("#featuredGrid");
const cropGrid = document.querySelector("#cropGrid");
const dashboardGrid = document.querySelector("#dashboardGrid");
const sourceStrip = document.querySelector("#sourceStrip");
const marketStatus = document.querySelector("#marketStatus");
const resultStatus = document.querySelector("#resultStatus");
const produceForm = document.querySelector("#produceForm");
const formStatus = document.querySelector("#formStatus");
const imageInput = document.querySelector("#newImage");

const sourceLinks = [
  {
    label: "PIB final crop estimates 2024-25",
    url: "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2192315"
  },
  {
    label: "PIB eNAM factsheet",
    url: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=149061&reg=3&lang=2"
  },
  {
    label: "ACROP mandi prices",
    url: "https://acrop.app/mandi"
  },
  {
    label: "Data.gov.in mandi dataset",
    url: "https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi"
  }
];

const nationalStats = [
  { label: "Foodgrain output", value: "357.73 MT", note: "India final estimate, 2024-25", type: "plain" },
  { label: "APMC markets tracked", value: "4,170", note: "ACROP mandi coverage, sourced from Agmarknet", type: "plain" },
  { label: "Commodities tracked", value: "561+", note: "Daily mandi prices across India", type: "plain" },
  { label: "eNAM trade value", value: "₹3.19L Cr", note: "Recorded through Dec 2023", type: "highlight" }
];

const productionSeries = [
  { label: "2015-16", value: 251.54 },
  { label: "2023-24", value: 332.3 },
  { label: "2024-25", value: 357.73 },
  { label: "Rice 24-25", value: 150.18 },
  { label: "Wheat 24-25", value: 117.94 }
];

const verifiedSnapshot = [
  { crop: "Carrot", price: 4766, priceLabel: "₹4,766/q", change: 11.3, direction: "up", type: "vegetable", source: "ACROP snapshot, May 27 2026" },
  { crop: "French Beans", price: 7014, priceLabel: "₹7,014/q", change: 11.2, direction: "up", type: "vegetable", source: "ACROP snapshot, May 27 2026" },
  { crop: "Chilly Capsicum", price: 3397, priceLabel: "₹3,397/q", change: 10.7, direction: "up", type: "vegetable", source: "ACROP snapshot, May 27 2026" },
  { crop: "Jowar", price: 3351, priceLabel: "₹3,351/q", change: 10.4, direction: "up", type: "grain", source: "ACROP snapshot, May 27 2026" },
  { crop: "Marigold", price: 21656, priceLabel: "₹21,656/q", change: 9.4, direction: "up", type: "vegetable", source: "ACROP snapshot, May 27 2026" },
  { crop: "Methi Seeds", price: 6557, priceLabel: "₹6,557/q", change: 8.9, direction: "down", type: "grain", source: "ACROP snapshot, May 27 2026" },
  { crop: "Orange", price: 10797, priceLabel: "₹10,797/q", change: 8.6, direction: "down", type: "fruit", source: "ACROP snapshot, May 27 2026" },
  { crop: "Water Melon", price: 1342, priceLabel: "₹1,342/q", change: 8.1, direction: "up", type: "fruit", source: "ACROP snapshot, May 27 2026" }
];

const cropAssets = {
  carrot: { image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=600&q=85", alt: "Fresh carrots", icon: "🥕" },
  "french beans": { image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=600&q=85", alt: "Green beans", icon: "🫘" },
  "chilly capsicum": { image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=85", alt: "Fresh capsicum", icon: "🫑" },
  jowar: { image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=85", alt: "Grain field", icon: "🌾" },
  marigold: { image: "https://images.unsplash.com/photo-1605749456464-11a0e36e1034?auto=format&fit=crop&w=600&q=85", alt: "Marigold flowers", icon: "🌼" },
  "methi seeds": { image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=85", alt: "Spices and seeds", icon: "🌱" },
  orange: { image: "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?auto=format&fit=crop&w=600&q=85", alt: "Fresh oranges", icon: "🍊" },
  "water melon": { image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=600&q=85", alt: "Fresh watermelon", icon: "🍉" }
};

const mapPins = [
  { kind: "farmer", className: "pin-one", label: "Tamil Nadu APMC coverage", detail: "Tamil Nadu: 478 markets across 38 districts" },
  { kind: "buyer", className: "pin-two", label: "Maharashtra APMC coverage", detail: "Maharashtra: 446 markets across 34 districts" },
  { kind: "farmer", className: "pin-three", label: "Madhya Pradesh APMC coverage", detail: "Madhya Pradesh: 442 markets across 51 districts" },
  { kind: "buyer", className: "pin-four", label: "Karnataka APMC coverage", detail: "Karnataka: 178 markets across 29 districts" }
];

let listings = verifiedSnapshot.map(hydrateListing);
let userListings = loadUserListings();
let searchQuery = "";
let uploadedImageUrl = "";
let marketMeta = {
  status: "snapshot",
  source: "ACROP mandi page snapshot captured May 27, 2026",
  updated: "Snapshot from page visible on May 27, 2026"
};

function normalizeCropName(name = "") {
  return name.toLowerCase().replace(/\([^)]*\)/g, "").trim();
}

function inferType(cropName) {
  const name = normalizeCropName(cropName);
  if (["wheat", "rice", "paddy", "maize", "bajra", "jowar", "methi seeds"].some((crop) => name.includes(crop))) return "grain";
  if (["mango", "banana", "apple", "orange", "grapes", "water melon"].some((crop) => name.includes(crop))) return "fruit";
  return "vegetable";
}

function findAsset(cropName) {
  const name = normalizeCropName(cropName);
  const key = Object.keys(cropAssets).find((crop) => name.includes(crop));
  return cropAssets[key] || {
    image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=600&q=85",
    alt: "Fresh produce",
    icon: "🌱"
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function loadUserListings() {
  try {
    return JSON.parse(localStorage.getItem("farmconnect-user-listings") || "[]");
  } catch (error) {
    return [];
  }
}

function saveUserListings() {
  localStorage.setItem("farmconnect-user-listings", JSON.stringify(userListings));
}

function hydrateListing(record) {
  const asset = findAsset(record.crop);
  return {
    ...record,
    type: record.type || inferType(record.crop),
    icon: asset.icon,
    image: record.image || asset.image,
    alt: record.alt || asset.alt,
    priceLabel: record.priceLabel || `₹${Number(record.price).toLocaleString("en-IN")}/q`,
    market: record.market || "India APMC top mover",
    source: record.source || "Agmarknet/Data.gov.in via ACROP"
  };
}

function getAllListings() {
  return [...userListings.map(hydrateListing), ...listings];
}

async function loadMandiPrices() {
  try {
    const response = await fetch("/api/mandi-prices", { cache: "no-store" });
    if (!response.ok) throw new Error("Local mandi endpoint unavailable");
    const data = await response.json();
    listings = data.records.map(hydrateListing);
    marketMeta = data;
  } catch (error) {
    listings = verifiedSnapshot.map(hydrateListing);
    marketMeta = {
      status: "snapshot",
      source: "ACROP mandi page snapshot captured May 27, 2026",
      updated: "Snapshot from page visible on May 27, 2026"
    };
  }

  renderAll();
}

function renderHeroMetrics() {
  heroMetrics.innerHTML = nationalStats.slice(0, 3).map((stat) => `
    <span><strong>${escapeHtml(stat.value)}</strong> ${escapeHtml(stat.label)}</span>
  `).join("");
}

function renderFeatured() {
  featuredGrid.innerHTML = getAllListings().slice(0, 3).map((item) => `
    <article class="feature-card">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" />
      <div>
        <span class="crop-icon">${escapeHtml(item.icon)}</span>
        <h3>${escapeHtml(item.crop)}</h3>
        <p>${escapeHtml(item.direction === "up" ? "Price rising" : "Price falling")} · ${escapeHtml(item.change)}%</p>
      </div>
      <strong>${escapeHtml(item.priceLabel)}</strong>
    </article>
  `).join("");
}

function renderMapPins() {
  mapPins.forEach((pin) => {
    const button = document.createElement("button");
    button.className = `pin ${pin.kind === "farmer" ? "farmer-pin" : "buyer-pin"} ${pin.className}`;
    button.dataset.detail = pin.detail;
    button.setAttribute("aria-label", pin.label);
    button.addEventListener("click", () => {
      mapPopup.textContent = button.dataset.detail;
      mapPopup.animate(
        [
          { transform: "translateY(8px)", opacity: 0.4 },
          { transform: "translateY(0)", opacity: 1 }
        ],
        { duration: 180, easing: "ease-out" }
      );
    });
    mapCard.appendChild(button);
  });
}

function passesPriceFilter(item) {
  if (priceFilter.selectedIndex === 1) return item.price > 0 && item.price < 3000;
  if (priceFilter.selectedIndex === 2) return item.price >= 3000 && item.price <= 7000;
  if (priceFilter.selectedIndex === 3) return item.price > 7000;
  return true;
}

function passesScopeFilter(item) {
  if (distanceFilter.selectedIndex === 1) return Math.abs(item.change) >= 8;
  if (distanceFilter.selectedIndex === 2) return ["Carrot", "Jowar", "Orange", "Water Melon"].includes(item.crop);
  return true;
}

function getFilteredListings() {
  const query = searchQuery.trim().toLowerCase();

  return getAllListings().filter((item) => {
    const typeMatch = cropFilter.value === "all" || item.type === cropFilter.value;
    const searchableText = [
      item.crop,
      item.market,
      item.source,
      item.type,
      item.priceLabel,
      item.direction === "up" ? "rising gainer up" : "falling down mover"
    ].join(" ").toLowerCase();
    const searchMatch = !query || searchableText.includes(query);

    return searchMatch && typeMatch && passesPriceFilter(item) && passesScopeFilter(item);
  });
}

function renderListings() {
  const visibleListings = getFilteredListings();
  const mode = marketMeta.status === "live" ? "Live fetch" : "Verified snapshot";
  marketStatus.textContent = `${mode}: ${marketMeta.updated}. Source: ${marketMeta.source}. Prices are wholesale mandi rates per quintal.`;
  resultStatus.textContent = `${visibleListings.length} of ${getAllListings().length} listings shown${searchQuery ? ` for "${searchQuery}"` : ""}.`;

  if (!visibleListings.length) {
    cropGrid.innerHTML = `<p class="empty-state">No matching records. Try another crop name, reset filters, or post a listing from the farmer form.</p>`;
    return;
  }

  cropGrid.innerHTML = visibleListings.map((item, index) => `
    <article class="crop-card ${index === 0 ? "nearby-match" : ""}" data-type="${escapeHtml(item.type)}">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" />
      <div class="card-content">
        <div class="card-topline">
          <h3>${escapeHtml(item.crop)}</h3>
          <span class="fresh-badge">${escapeHtml(item.direction === "up" ? "▲" : "▼")} ${escapeHtml(item.change)}%</span>
        </div>
        <p class="price">${escapeHtml(item.priceLabel)} <span>${escapeHtml(item.market)}</span></p>
        <div class="tags">
          <span class="fair-tag">${escapeHtml(item.direction === "up" ? "Top gainer" : "Top mover")}</span>
          <span>${escapeHtml(item.source)}</span>
        </div>
        <div class="card-actions">
          <a class="button-link" href="https://acrop.app/mandi" target="_blank" rel="noreferrer">View Source</a>
          <button class="ghost-action translate-btn" type="button">Translate Listing</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderDashboard() {
  const tallest = Math.max(...productionSeries.map((item) => item.value));
  const bars = productionSeries.map((item) => `
    <span style="height: ${Math.round((item.value / tallest) * 100)}%" title="${escapeHtml(item.label)}: ${escapeHtml(item.value)} MT"></span>
  `).join("");

  dashboardGrid.innerHTML = `
    ${nationalStats.map((stat) => `
      <article class="stat-card ${stat.type === "highlight" ? "savings-card" : ""}">
        <span>${escapeHtml(stat.label)}</span>
        <strong>${escapeHtml(stat.value)}</strong>
        <small>${escapeHtml(stat.note)}</small>
      </article>
    `).join("")}
    <article class="chart-card">
      <div>
        <span>Production comparison</span>
        <strong>Major foodgrain milestones</strong>
        <small>Values in million tonnes</small>
      </div>
      <div class="bar-chart" aria-label="Foodgrain production comparison chart">${bars}</div>
    </article>
  `;
}

function renderSources() {
  sourceStrip.innerHTML = sourceLinks.map((source) => `
    <a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>
  `).join("");
}

function renderAll() {
  renderHeroMetrics();
  renderFeatured();
  renderListings();
  renderDashboard();
  renderSources();
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchQuery = searchInput.value.trim();
  searchStatus.textContent = searchQuery
    ? `Searching mandi records for "${searchQuery}".`
    : "Showing all live mandi records.";
  renderListings();
  document.querySelector("#buy").scrollIntoView({ behavior: "smooth", block: "start" });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  searchStatus.textContent = searchQuery ? `Filtering as you type: "${searchQuery}".` : "";
  renderListings();
});

[cropFilter, priceFilter, distanceFilter].forEach((filter) => {
  filter.addEventListener("change", renderListings);
});

resetFilters.addEventListener("click", () => {
  cropFilter.value = "all";
  priceFilter.selectedIndex = 0;
  distanceFilter.selectedIndex = 0;
  searchInput.value = "";
  searchQuery = "";
  searchStatus.textContent = "Filters cleared. Showing all records.";
  renderListings();
});

clearPosts.addEventListener("click", () => {
  userListings = [];
  saveUserListings();
  formStatus.textContent = "Your user-submitted listings were cleared.";
  renderAll();
});

refreshPrices.addEventListener("click", async () => {
  refreshPrices.disabled = true;
  refreshPrices.textContent = "Refreshing...";
  marketStatus.textContent = "Refreshing live mandi prices...";
  await loadMandiPrices();
  refreshPrices.disabled = false;
  refreshPrices.textContent = "Refresh prices";
});

imageInput.addEventListener("change", () => {
  const file = imageInput.files?.[0];
  uploadedImageUrl = file ? URL.createObjectURL(file) : "";
  const uploadLabel = imageInput.closest(".upload-box").querySelector("span");
  uploadLabel.textContent = file ? `Selected: ${file.name}` : "Upload crop image";
});

cropGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".translate-btn");
  if (!button) return;

  const card = button.closest(".crop-card");
  const selectedLanguage = languageSelect.value;
  card.classList.toggle("translated");
  button.textContent = card.classList.contains("translated")
    ? `Translated to ${selectedLanguage}`
    : "Translate Listing";
});

produceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const crop = document.querySelector("#newCropName").value.trim();
  const asset = findAsset(crop);
  const rawPrice = document.querySelector("#newPrice").value.trim();
  const priceNumber = Number(rawPrice.replace(/[^\d.]/g, ""));

  const submittedListing = {
    crop,
    type: inferType(crop),
    image: uploadedImageUrl || asset.image,
    alt: asset.alt,
    icon: asset.icon,
    price: priceNumber,
    priceLabel: rawPrice,
    change: 0,
    direction: "up",
    market: document.querySelector("#newLocation").value.trim(),
    source: "User-submitted listing, not independently verified"
  };

  userListings.unshift(submittedListing);
  saveUserListings();

  formStatus.textContent = `${crop} added as a user-submitted listing.`;
  produceForm.reset();
  uploadedImageUrl = "";
  imageInput.closest(".upload-box").querySelector("span").textContent = "Upload crop image";
  renderAll();
});

renderMapPins();
renderAll();
loadMandiPrices();
