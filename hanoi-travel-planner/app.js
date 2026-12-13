// Logic tương tác toàn diện (CRUD cho mọi mục + Xuất data.js lên GitHub + Sao lưu JSON)
const STORAGE_KEY = "hanoi_travel_planner_v2";
const CURRENT_DATA_VERSION = typeof DATA_VERSION !== "undefined" ? DATA_VERSION : "v1";

const CATEGORY_META = {
  sightseeing: { label: "🏛️ Tham quan", cls: "cat-sightseeing" },
  food: { label: "🍜 Ăn uống", cls: "cat-food" },
  cafe: { label: "☕ Cà phê", cls: "cat-cafe" },
  nightlife: { label: "🌙 Buổi tối", cls: "cat-nightlife" },
  shopping: { label: "🛍️ Mua sắm", cls: "cat-shopping" }
};

const TIER_DEFAULT_LABELS = {
  budget: "Tiết kiệm",
  mid: "Tầm trung 4★",
  upscale: "Cao cấp",
  luxury: "5★ Sang trọng",
  homestay: "Homestay / Căn hộ"
};

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function formatVND(amount) {
  return Math.round(Number(amount) || 0).toLocaleString("vi-VN") + "đ";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mapsUrl(query) {
  const dest = (state?.tripMeta?.destination || "").trim();
  const q = dest && !query.toLowerCase().includes(dest.toLowerCase()) ? `${query}, ${dest}` : query;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}

function slugifyTitle(str) {
  return String(str || "chuyen-du-lich")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "lich-trinh";
}

function defaultState() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return {
    dataVersion: CURRENT_DATA_VERSION,
    theme: "light",
    tripMeta: clone(HANOI_DATA.tripMeta || {
      badge: "HN",
      title: "Hà Nội Travel Planner",
      subtitle: "Lịch trình · Ẩm thực · Thuê xe & Xe khách · Khách sạn · Sửa trực tiếp & Đồng bộ GitHub",
      destination: "Hà Nội"
    }),
    tripDays: HANOI_DATA.defaultTripDays || 3,
    tripGuests: 2,
    tripRooms: 1,
    tripStart: tomorrow.toISOString().slice(0, 10),
    activeDayFilter: "all",
    activeFoodCat: "all",
    foodQuery: "",
    activeTransportCat: "motorbike",
    activeHotelFilter: "all",

    // Toàn bộ dữ liệu có thể Thêm / Sửa / Xóa trực tiếp trên giao diện:
    dayThemes: clone(HANOI_DATA.dayThemes || {}),
    itinerary: clone(HANOI_DATA.defaultItinerary || []),
    foods: clone(HANOI_DATA.foods || []),
    transport: clone(HANOI_DATA.transport || { motorbike: [], car: [], coach: [] }),
    hotels: clone(HANOI_DATA.hotels || []),
    packing: clone(HANOI_DATA.packingChecklist || []),
    tips: clone(HANOI_DATA.localTips || []),

    wishlist: ["f1", "f4", "f6", "f14"],
    selectedHotelId: "h2",
    selectedTransportId: "m1",
    transportName: "Thuê xe máy (MOTOGO Hà Nội)",
    transportUnitPrice: 150000,
    transportQty: 2,
    intercityCostPerPerson: 0,
    extraBudget: 500000
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2800);
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("btnTheme");
  btn.textContent = state.theme === "dark" ? "☀️ Giao diện sáng" : "🌙 Giao diện tối";
}

function checkDataVersionBanner() {
  const banner = document.getElementById("updateBanner");
  if (state.dataVersion && state.dataVersion !== CURRENT_DATA_VERSION) {
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }
}

// --- CALCULATIONS ---
function calcTransportCost() {
  const unit = Math.max(0, Number(state.transportUnitPrice) || 0);
  const qty = Math.max(0, Number(state.transportQty) || 0);
  const guests = Math.max(1, Number(state.tripGuests) || 1);
  const intercity = Math.max(0, Number(state.intercityCostPerPerson) || 0) * guests;
  return unit * qty + intercity;
}

function calcBudgetSummary() {
  const days = state.tripDays;
  const nights = Math.max(1, days - 1);
  const guests = Math.max(1, Number(state.tripGuests) || 1);
  const rooms = Math.max(1, Number(state.tripRooms) || 1);

  const activeItems = state.itinerary.filter((x) => x.day <= days);
  let foodPerPerson = 0;
  let ticketPerPerson = 0;
  let otherActPerPerson = 0;

  for (const item of activeItems) {
    const c = Number(item.cost) || 0;
    if (item.category === "food" || item.category === "cafe") foodPerPerson += c;
    else if (item.category === "sightseeing" || item.category === "nightlife") ticketPerPerson += c;
    else otherActPerPerson += c;
  }

  const foodTotal = foodPerPerson * guests;
  const ticketTotal = (ticketPerPerson + otherActPerPerson) * guests;
  const hotel = state.hotels.find((h) => h.id === state.selectedHotelId);
  const hotelTotal = hotel ? (Number(hotel.pricePerNight) || 0) * nights * rooms : 0;
  const transportTotal = calcTransportCost();
  const extraTotal = Math.max(0, Number(state.extraBudget) || 0);
  const grandTotal = foodTotal + ticketTotal + hotelTotal + transportTotal + extraTotal;

  return {
    nights,
    guests,
    rooms,
    hotel,
    foodTotal,
    ticketTotal,
    hotelTotal,
    transportTotal,
    extraTotal,
    grandTotal,
    perPerson: Math.round(grandTotal / guests)
  };
}

function updateHeaderStats() {
  const summary = calcBudgetSummary();
  document.getElementById("headerPerPerson").textContent = formatVND(summary.perPerson);
  document.getElementById("headerTotalCost").textContent = formatVND(summary.grandTotal);
  const validWishCount = state.wishlist.filter((id) => state.foods.some((f) => f.id === id)).length;
  document.getElementById("wishlistBadge").textContent = validWishCount;
  document.getElementById("wishChipCount").textContent = validWishCount;
}

function formatDayDate(dayIndex) {
  if (!state.tripStart) return "";
  const d = new Date(state.tripStart + "T00:00:00");
  if (isNaN(d.getTime())) return "";
  d.setDate(d.getDate() + (dayIndex - 1));
  return d.toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" });
}

// --- RENDER ITINERARY ---
function renderItinerary() {
  const dayFilterBar = document.getElementById("dayFilterBar");
  let filterHtml = `<button class="chip ${state.activeDayFilter === "all" ? "active" : ""}" data-day="all">Tất cả (${state.tripDays} ngày)</button>`;
  for (let d = 1; d <= state.tripDays; d++) {
    filterHtml += `<button class="chip ${String(state.activeDayFilter) === String(d) ? "active" : ""}" data-day="${d}">Ngày ${d}</button>`;
  }
  filterHtml += `<button class="chip" data-action="quick-add-day" title="Thêm 1 ngày mới vào lịch trình">+ Thêm ngày</button>`;
  dayFilterBar.innerHTML = filterHtml;

  const visibleItems = state.itinerary.filter((item) => item.day <= state.tripDays);
  const doneCount = visibleItems.filter((i) => i.done).length;
  const pct = visibleItems.length ? Math.round((doneCount / visibleItems.length) * 100) : 0;
  document.getElementById("progressText").textContent = `Hoàn thành ${doneCount}/${visibleItems.length} điểm (${pct}%)`;
  document.getElementById("progressFill").style.width = pct + "%";

  const container = document.getElementById("itineraryList");
  const daysToShow = state.activeDayFilter === "all"
    ? Array.from({ length: state.tripDays }, (_, i) => i + 1)
    : [Number(state.activeDayFilter)];

  container.innerHTML = daysToShow.map((dayNum) => {
    const items = state.itinerary
      .filter((x) => x.day === dayNum)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""));
    const dayCost = items.reduce((sum, x) => sum + (Number(x.cost) || 0), 0);
    const dateLabel = formatDayDate(dayNum);
    const theme = state.dayThemes[dayNum] || "Khám phá Hà Nội tự do";

    const rowsHtml = items.length
      ? items.map((item) => {
          const cat = CATEGORY_META[item.category] || CATEGORY_META.sightseeing;
          return `
            <div class="activity-item ${item.done ? "done" : ""}">
              <input class="act-check" type="checkbox" ${item.done ? "checked" : ""} data-action="toggle" data-id="${item.id}" />
              <div class="act-time">${escapeHtml(item.time || "--:--")}</div>
              <div class="act-main">
                <h4 class="act-title">${escapeHtml(item.title)}</h4>
                <div class="act-meta">
                  <span class="tag ${cat.cls}">${cat.label}</span>
                  ${item.area ? `<span class="tag">📍 ${escapeHtml(item.area)}</span>` : ""}
                  <span class="tag price">💵 ${item.cost > 0 ? formatVND(item.cost) + "/người" : "Miễn phí"}</span>
                </div>
                ${item.address ? `<p class="act-note"><strong>Địa chỉ:</strong> ${escapeHtml(item.address)}</p>` : ""}
                ${item.note ? `<p class="act-note">${escapeHtml(item.note)}</p>` : ""}
              </div>
              <div class="act-actions">
                <a class="btn btn-ghost btn-sm" href="${mapsUrl(item.address || item.title)}" target="_blank" rel="noopener">🗺️ Maps</a>
                <button class="icon-btn" data-action="edit" data-id="${item.id}" title="Chỉnh sửa địa điểm & giá">✏️</button>
                <button class="icon-btn" data-action="delete" data-id="${item.id}" title="Xóa">🗑️</button>
              </div>
            </div>
          `;
        }).join("")
      : `<p class="muted">Chưa có hoạt động nào trong Ngày ${dayNum}. Nhấn "+ Thêm hoạt động" để bổ sung!</p>`;

    return `
      <div class="day-section">
        <div class="day-header">
          <div class="day-title">
            <span class="day-badge">Ngày ${dayNum} ${dateLabel ? "· " + dateLabel : ""}</span>
            <strong>${escapeHtml(theme)}</strong>
            <button class="icon-btn" data-action="edit-day-theme" data-day="${dayNum}" title="Đổi tiêu đề ngày ${dayNum}">✏️</button>
            <button class="btn btn-ghost btn-sm" data-action="add-to-day" data-day="${dayNum}">+ Thêm điểm</button>
            ${dayNum === state.tripDays && state.tripDays > 1 ? `<button class="icon-btn" data-action="remove-last-day" title="Xóa Ngày ${dayNum}">🗑️</button>` : ""}
          </div>
          <span class="muted">Ước tính ngày ${dayNum}: <strong>${formatVND(dayCost)}/người</strong></span>
        </div>
        ${rowsHtml}
      </div>
    `;
  }).join("");
}

// --- RENDER FOOD ---
function renderFood() {
  const grid = document.getElementById("foodGrid");
  const q = state.foodQuery.trim().toLowerCase();
  const cat = state.activeFoodCat;

  const list = state.foods.filter((f) => {
    if (cat === "wishlist" && !state.wishlist.includes(f.id)) return false;
    if (cat !== "all" && cat !== "wishlist" && f.category !== cat) return false;
    if (q) {
      const hay = `${f.name} ${f.dish} ${f.area} ${f.address} ${f.desc}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!list.length) {
    grid.innerHTML = `<div class="panel-card"><p class="muted">Chưa có quán ăn nào khớp bộ lọc. Bạn có thể bấm "+ Thêm quán ăn".</p></div>`;
    return;
  }

  grid.innerHTML = list.map((f) => {
    const wished = state.wishlist.includes(f.id);
    return `
      <article class="item-card">
        <div>
          <div class="card-top-row">
            <h3>${escapeHtml(f.name)}</h3>
            ${f.badge ? `<span class="card-badge">${escapeHtml(f.badge)}</span>` : ""}
          </div>
          <p class="card-sub">🍽️ ${escapeHtml(f.dish)}</p>
          <p class="card-desc">${escapeHtml(f.desc)}</p>
          <ul class="info-list">
            <li>📍 <strong>Địa chỉ:</strong> ${escapeHtml(f.address)}</li>
            <li>⏰ <strong>Giờ mở:</strong> ${escapeHtml(f.hours)}</li>
            <li>💵 <strong>Giá:</strong> ${escapeHtml(f.price || formatVND(f.costNum))}</li>
          </ul>
        </div>
        <div class="card-footer">
          <div class="card-footer-group">
            <button class="btn ${wished ? "btn-primary" : "btn-secondary"} btn-sm" data-food-wish="${f.id}">
              ${wished ? "❤️ Đã lưu" : "🤍 Lưu"}
            </button>
            <button class="btn btn-secondary btn-sm" data-food-add="${f.id}">+ Lịch trình</button>
            <a class="btn btn-ghost btn-sm" href="${mapsUrl(f.name + " " + f.address)}" target="_blank" rel="noopener">🗺️ Maps</a>
          </div>
          <div class="card-footer-group">
            <button class="icon-btn" data-food-edit="${f.id}" title="Sửa quán ăn & giá">✏️</button>
            <button class="icon-btn" data-food-del="${f.id}" title="Xóa quán ăn">🗑️</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// --- RENDER TRANSPORT ---
function renderTransport() {
  const cat = state.activeTransportCat;
  const list = state.transport[cat] || [];
  const grid = document.getElementById("transportGrid");

  document.getElementById("calcTransportName").value = state.transportName;
  document.getElementById("calcTransportUnitPrice").value = state.transportUnitPrice;
  document.getElementById("calcTransportQty").value = state.transportQty;
  document.getElementById("calcIntercity").value = state.intercityCostPerPerson;
  document.getElementById("calcTransportTotal").textContent = formatVND(calcTransportCost());

  if (!list.length) {
    grid.innerHTML = `<div class="panel-card"><p class="muted">Chưa có dịch vụ nào trong mục này. Bấm "+ Thêm chỗ thuê xe" để tạo mới.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((t) => {
    const isSel = t.id === state.selectedTransportId;
    return `
      <article class="item-card ${isSel ? "selected-card" : ""}">
        <div>
          <div class="card-top-row">
            <h3>${escapeHtml(t.name)}</h3>
            <span class="card-badge">${escapeHtml(t.priceLabel || formatVND(t.dailyCost))}</span>
          </div>
          <ul class="info-list" style="margin-top:8px;">
            <li>📍 <strong>Khu vực:</strong> ${escapeHtml(t.area)}</li>
            <li>🚘 <strong>Dòng xe / Nhà xe:</strong> ${escapeHtml(t.types)}</li>
            <li>🪪 <strong>Thủ tục / Liên hệ:</strong> ${escapeHtml(t.deposit)}</li>
            <li>💵 <strong>Đơn giá tính ngân sách:</strong> ${formatVND(t.dailyCost)}</li>
          </ul>
          ${t.highlights && t.highlights.length ? `<ul class="bullet-list">${t.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>` : ""}
          ${t.tip ? `<div class="tip-box">💡 <strong>Kinh nghiệm:</strong> ${escapeHtml(t.tip)}</div>` : ""}
        </div>
        <div class="card-footer">
          <div class="card-footer-group">
            <button class="btn ${isSel ? "btn-primary" : "btn-secondary"} btn-sm" data-trans-select="${t.id}" data-trans-cat="${cat}">
              ${isSel ? "✓ Đang chọn" : "Chọn vào ngân sách"}
            </button>
            <a class="btn btn-ghost btn-sm" href="${mapsUrl(t.name)}" target="_blank" rel="noopener">🗺️ Maps</a>
          </div>
          <div class="card-footer-group">
            <button class="icon-btn" data-trans-edit="${t.id}" data-trans-cat="${cat}" title="Sửa dịch vụ & giá">✏️</button>
            <button class="icon-btn" data-trans-del="${t.id}" data-trans-cat="${cat}" title="Xóa">🗑️</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// --- RENDER HOTELS ---
function renderHotels() {
  const filter = state.activeHotelFilter;
  const list = state.hotels.filter((h) => filter === "all" || h.tier === filter);
  const grid = document.getElementById("hotelGrid");
  const banner = document.getElementById("selectedHotelBanner");
  const selected = state.hotels.find((h) => h.id === state.selectedHotelId);
  const nights = Math.max(1, state.tripDays - 1);

  if (selected) {
    const total = (Number(selected.pricePerNight) || 0) * nights * state.tripRooms;
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div>
        <strong>✅ Khách sạn đang chọn:</strong> ${escapeHtml(selected.name)} (${escapeHtml(selected.area)})
        · <strong>${nights} đêm × ${state.tripRooms} phòng = ${formatVND(total)}</strong>
      </div>
      <button class="btn btn-ghost btn-sm" id="btnClearHotel">Bỏ chọn</button>
    `;
    document.getElementById("btnClearHotel").onclick = () => {
      state.selectedHotelId = null;
      saveState();
      renderAll();
    };
  } else {
    banner.classList.add("hidden");
  }

  if (!list.length) {
    grid.innerHTML = `<div class="panel-card"><p class="muted">Chưa có khách sạn nào trong phân khúc này. Bấm "+ Thêm khách sạn" để tạo mới.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((h) => {
    const isSel = h.id === state.selectedHotelId;
    return `
      <article class="item-card ${isSel ? "selected-card" : ""}">
        <div>
          <div class="card-top-row">
            <h3>${escapeHtml(h.name)}</h3>
            <span class="card-badge">${escapeHtml(h.tierLabel || TIER_DEFAULT_LABELS[h.tier] || "Khách sạn")}</span>
          </div>
          <p class="card-sub">💵 ${escapeHtml(h.priceRange || formatVND(h.pricePerNight) + "/đêm")} <span class="muted">(tính ngân sách: ${formatVND(h.pricePerNight)}/đêm)</span></p>
          <p class="card-desc">${escapeHtml(h.desc)}</p>
          <ul class="info-list">
            <li>📍 <strong>Địa chỉ:</strong> ${escapeHtml(h.address)}</li>
            <li>🚶 <strong>Vị trí:</strong> ${escapeHtml(h.distance)}</li>
          </ul>
          ${h.amenities && h.amenities.length ? `<div class="act-meta" style="margin-top:10px;">${h.amenities.map((a) => `<span class="tag">✓ ${escapeHtml(a)}</span>`).join("")}</div>` : ""}
        </div>
        <div class="card-footer">
          <div class="card-footer-group">
            <button class="btn ${isSel ? "btn-primary" : "btn-secondary"} btn-sm" data-hotel-select="${h.id}">
              ${isSel ? "✓ Đang chọn" : "Chọn khách sạn"}
            </button>
            <a class="btn btn-ghost btn-sm" href="${mapsUrl(h.name + " " + h.address)}" target="_blank" rel="noopener">🗺️ Maps</a>
          </div>
          <div class="card-footer-group">
            <button class="icon-btn" data-hotel-edit="${h.id}" title="Sửa khách sạn & giá">✏️</button>
            <button class="icon-btn" data-hotel-del="${h.id}" title="Xóa">🗑️</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// --- RENDER BUDGET & CHECKLIST & TIPS ---
function renderBudget() {
  const s = calcBudgetSummary();
  document.getElementById("budgetGrandTotal").textContent = formatVND(s.grandTotal);
  document.getElementById("budgetPerPerson").textContent = formatVND(s.perPerson);
  document.getElementById("extraBudget").value = state.extraBudget;

  const rows = [
    { label: `🏨 Khách sạn (${s.hotel ? s.hotel.name : "Chưa chọn"} · ${s.nights} đêm × ${s.rooms} phòng)`, value: s.hotelTotal, color: "#b91c1c" },
    { label: `🍜 Ăn uống & Cà phê theo lịch trình (${s.guests} người)`, value: s.foodTotal, color: "#d97706" },
    { label: `🚗 Di chuyển (${state.transportName || "Chưa đặt tên"})`, value: s.transportTotal, color: "#2563eb" },
    { label: `🎟️ Vé tham quan & Trải nghiệm (${s.guests} người)`, value: s.ticketTotal, color: "#15803d" },
    { label: `🎁 Chi phí phát sinh / Mua quà thêm`, value: s.extraTotal, color: "#7c3aed" }
  ];

  const maxBase = Math.max(1, s.grandTotal);
  document.getElementById("budgetBreakdown").innerHTML = rows.map((r) => {
    const pct = Math.round((r.value / maxBase) * 100);
    return `
      <div>
        <div class="breakdown-item-top">
          <span>${escapeHtml(r.label)}</span>
          <strong>${formatVND(r.value)} (${pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${r.color};"></div></div>
      </div>
    `;
  }).join("");

  const donePack = state.packing.filter((p) => p.done).length;
  document.getElementById("packingProgress").textContent = `${donePack}/${state.packing.length}`;
  document.getElementById("packingList").innerHTML = state.packing.map((p) => `
    <div class="check-row ${p.done ? "done" : ""}">
      <label>
        <input type="checkbox" ${p.done ? "checked" : ""} data-pack-toggle="${p.id}" />
        <span>${escapeHtml(p.text)}</span>
      </label>
      <button class="icon-btn" data-pack-del="${p.id}" title="Xóa">✕</button>
    </div>
  `).join("");

  document.getElementById("tipsList").innerHTML = state.tips.map((t) => `
    <div class="tip-card">
      <div class="tip-card-head">
        <strong>${escapeHtml(t.title)}</strong>
        <div class="card-footer-group">
          <button class="icon-btn" data-tip-edit="${t.id}" title="Sửa mẹo">✏️</button>
          <button class="icon-btn" data-tip-del="${t.id}" title="Xóa mẹo">🗑️</button>
        </div>
      </div>
      <p>${escapeHtml(t.text)}</p>
    </div>
  `).join("");
}

function renderTripMeta() {
  const meta = state.tripMeta || { badge: "✈️", title: "Travel Planner", subtitle: "", destination: "" };
  const dest = (meta.destination || "").trim();
  document.title = meta.title || "Travel Planner";
  document.getElementById("brandBadge").textContent = meta.badge || "✈️";
  document.getElementById("brandTitle").textContent = meta.title || "Travel Planner";
  document.getElementById("brandSubtitle").textContent = meta.subtitle || "";
  document.getElementById("itineraryHeading").textContent = dest ? `Lịch trình khám phá ${dest}` : "Lịch trình tham quan";
  document.getElementById("foodHeading").textContent = dest ? `Bản đồ Ẩm thực & Quán ăn ngon ${dest}` : "Bản đồ Ẩm thực & Quán ăn ngon";
  document.getElementById("hotelHeading").textContent = dest ? `Gợi ý Khách sạn & Lưu trú tại ${dest}` : "Gợi ý Khách sạn & Lưu trú";
  document.getElementById("tipsHeading").textContent = dest ? `💡 Mẹo du lịch ${dest}` : "💡 Mẹo du lịch cần biết";
}

function renderAll() {
  applyTheme();
  checkDataVersionBanner();
  renderTripMeta();
  const nights = Math.max(0, state.tripDays - 1);
  document.getElementById("tripDays").value = state.tripDays;
  document.getElementById("tripNightsLabel").textContent = `${state.tripDays}N${nights}Đ`;
  document.getElementById("tripGuests").value = state.tripGuests;
  document.getElementById("tripRooms").value = state.tripRooms;
  document.getElementById("tripStart").value = state.tripStart;
  updateHeaderStats();
  renderItinerary();
  renderFood();
  renderTransport();
  renderHotels();
  renderBudget();
}

function addNewDay() {
  if (state.tripDays >= 30) {
    showToast("Tối đa 30 ngày cho một lịch trình!");
    return;
  }
  state.tripDays += 1;
  const newDay = state.tripDays;
  const dest = state.tripMeta?.destination || "điểm đến";
  if (!state.dayThemes[newDay]) {
    state.dayThemes[newDay] = `Khám phá ${dest} – Ngày ${newDay}`;
  }
  state.activeDayFilter = String(newDay);
  saveState();
  renderAll();
  showToast(`Đã thêm Ngày ${newDay} vào lịch trình!`);
}

function setTripDays(n) {
  const next = Math.min(30, Math.max(1, Number(n) || 1));
  state.tripDays = next;
  const dest = state.tripMeta?.destination || "điểm đến";
  if (!state.dayThemes[next]) state.dayThemes[next] = `Khám phá ${dest} – Ngày ${next}`;
  if (state.activeDayFilter !== "all" && Number(state.activeDayFilter) > state.tripDays) {
    state.activeDayFilter = "all";
  }
  saveState();
  renderAll();
}

function openTripMetaModal() {
  const m = state.tripMeta || {};
  document.getElementById("metaTitle").value = m.title || "";
  document.getElementById("metaDestination").value = m.destination || "";
  document.getElementById("metaBadge").value = m.badge || "";
  document.getElementById("metaSubtitle").value = m.subtitle || "";
  openModal("tripMetaModal");
  document.getElementById("metaTitle").focus();
}

// --- MODAL OPENERS ---
function syncActivityDayOptions(selectedDay) {
  const sel = document.getElementById("actDay");
  const maxDay = Math.max(state.tripDays, Number(selectedDay) || 1);
  let html = "";
  for (let d = 1; d <= maxDay; d++) {
    html += `<option value="${d}">Ngày ${d}</option>`;
  }
  sel.innerHTML = html;
}

function openActivityModal(activity = null) {
  const targetDay = activity?.day || (state.activeDayFilter !== "all" ? Number(state.activeDayFilter) : 1);
  syncActivityDayOptions(targetDay);
  document.getElementById("actModalTitle").textContent = activity && activity.id ? "Chỉnh sửa hoạt động" : "Thêm hoạt động vào lịch trình";
  document.getElementById("actId").value = activity?.id || "";
  document.getElementById("actDay").value = String(targetDay);
  document.getElementById("actTime").value = activity?.time || "09:00";
  document.getElementById("actCategory").value = activity?.category || "sightseeing";
  document.getElementById("actTitle").value = activity?.title || "";
  document.getElementById("actArea").value = activity?.area || "Hoàn Kiếm";
  document.getElementById("actCost").value = activity?.cost ?? 50000;
  document.getElementById("actAddress").value = activity?.address || "";
  document.getElementById("actNote").value = activity?.note || "";
  openModal("activityModal");
  document.getElementById("actTitle").focus();
}

function openFoodModal(food = null) {
  document.getElementById("foodModalTitle").textContent = food ? "Chỉnh sửa quán ăn" : "Thêm quán ăn mới";
  document.getElementById("foodId").value = food?.id || "";
  document.getElementById("foodName").value = food?.name || "";
  document.getElementById("foodCategory").value = food?.category || "pho-bun";
  document.getElementById("foodDish").value = food?.dish || "";
  document.getElementById("foodBadge").value = food?.badge || "";
  document.getElementById("foodArea").value = food?.area || "Hoàn Kiếm";
  document.getElementById("foodHours").value = food?.hours || "07:00 – 21:00";
  document.getElementById("foodAddress").value = food?.address || "";
  document.getElementById("foodPriceLabel").value = food?.price || "50.000 – 80.000đ";
  document.getElementById("foodCostNum").value = food?.costNum ?? 65000;
  document.getElementById("foodDesc").value = food?.desc || "";
  openModal("foodModal");
  document.getElementById("foodName").focus();
}

function openTransportModal(item = null, cat = null) {
  const targetCat = cat || state.activeTransportCat;
  document.getElementById("transportModalTitle").textContent = item ? "Chỉnh sửa dịch vụ thuê xe" : "Thêm chỗ thuê xe / nhà xe";
  document.getElementById("transId").value = item?.id || "";
  document.getElementById("transOldCat").value = item ? targetCat : "";
  document.getElementById("transCat").value = targetCat;
  document.getElementById("transName").value = item?.name || "";
  document.getElementById("transDailyCost").value = item?.dailyCost ?? 150000;
  document.getElementById("transPriceLabel").value = item?.priceLabel || "";
  document.getElementById("transArea").value = item?.area || "Hoàn Kiếm";
  document.getElementById("transTypes").value = item?.types || "";
  document.getElementById("transDeposit").value = item?.deposit || "";
  document.getElementById("transHighlights").value = (item?.highlights || []).join("\n");
  document.getElementById("transTip").value = item?.tip || "";
  openModal("transportModal");
  document.getElementById("transName").focus();
}

function openHotelModal(hotel = null) {
  document.getElementById("hotelModalTitle").textContent = hotel ? "Chỉnh sửa khách sạn" : "Thêm khách sạn mới";
  document.getElementById("hotelId").value = hotel?.id || "";
  document.getElementById("hotelName").value = hotel?.name || "";
  document.getElementById("hotelTier").value = hotel?.tier || "mid";
  document.getElementById("hotelTierLabel").value = hotel?.tierLabel || "";
  document.getElementById("hotelArea").value = hotel?.area || "Hoàn Kiếm";
  document.getElementById("hotelPricePerNight").value = hotel?.pricePerNight ?? 1200000;
  document.getElementById("hotelPriceRange").value = hotel?.priceRange || "";
  document.getElementById("hotelAddress").value = hotel?.address || "";
  document.getElementById("hotelDistance").value = hotel?.distance || "";
  document.getElementById("hotelAmenities").value = (hotel?.amenities || []).join(", ");
  document.getElementById("hotelDesc").value = hotel?.desc || "";
  openModal("hotelModal");
  document.getElementById("hotelName").focus();
}

function openTipModal(tip = null) {
  document.getElementById("tipModalTitle").textContent = tip ? "Chỉnh sửa mẹo du lịch" : "Thêm mẹo du lịch";
  document.getElementById("tipId").value = tip?.id || "";
  document.getElementById("tipTitle").value = tip?.title || "";
  document.getElementById("tipText").value = tip?.text || "";
  openModal("tipModal");
  document.getElementById("tipTitle").focus();
}

// --- EXPORTS (Markdown, JSON, data.js for GitHub) ---
function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportMarkdown() {
  const s = calcBudgetSummary();
  const title = state.tripMeta?.title || "Lịch Trình Du Lịch";
  let md = `# ${title} (${state.tripDays} Ngày ${s.nights} Đêm)\n\n`;
  md += `- **Điểm đến:** ${state.tripMeta?.destination || "Chưa ghi"}\n`;
  md += `- **Ngày khởi hành:** ${state.tripStart || "Chưa chọn"}\n`;
  md += `- **Số người:** ${state.tripGuests} | **Số phòng:** ${state.tripRooms}\n`;
  md += `- **Khách sạn:** ${s.hotel ? `${s.hotel.name} (${s.hotel.address})` : "Chưa chọn"}\n`;
  md += `- **Di chuyển:** ${state.transportName || "Chưa chọn"} (${formatVND(s.transportTotal)})\n`;
  md += `- **Tổng ngân sách dự trù:** ${formatVND(s.grandTotal)} (~${formatVND(s.perPerson)}/người)\n\n`;

  for (let d = 1; d <= state.tripDays; d++) {
    md += `## Ngày ${d}: ${state.dayThemes[d] || "Khám phá tự do"}\n`;
    state.itinerary
      .filter((i) => i.day === d)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
      .forEach((item) => {
        md += `- **${item.time}** — ${item.title} (${item.cost > 0 ? formatVND(item.cost) : "Miễn phí"})\n`;
        if (item.address) md += `  - Địa chỉ: ${item.address}\n`;
        if (item.note) md += `  - Ghi chú: ${item.note}\n`;
      });
    md += `\n`;
  }
  downloadFile(`${slugifyTitle(title)}-${state.tripDays}N${s.nights}D.md`, md, "text/markdown;charset=utf-8");
  showToast("Đã tải file lịch trình (.md)!");
}

function exportDataJsForGitHub() {
  const newVersion = new Date().toISOString().slice(0, 19).replace("T", "-");
  const payload = {
    tripMeta: state.tripMeta,
    defaultTripDays: state.tripDays,
    dayThemes: state.dayThemes,
    defaultItinerary: state.itinerary,
    foods: state.foods,
    transport: state.transport,
    hotels: state.hotels,
    packingChecklist: state.packing,
    localTips: state.tips
  };
  const content =
`// ============================================================================
// DỮ LIỆU GỐC - HÀ NỘI TRAVEL PLANNER (Xuất từ Web App lúc ${new Date().toLocaleString("vi-VN")})
// Thay thế file data.js trên GitHub repository để cập nhật cho mọi thiết bị!
// ============================================================================

const DATA_VERSION = "${newVersion}";

const HANOI_DATA = ${JSON.stringify(payload, null, 2)};
`;
  state.dataVersion = newVersion;
  saveState();
  downloadFile("data.js", content, "application/javascript;charset=utf-8");
  showToast("Đã tải data.js! Hãy tải đè lên GitHub để cập nhật cho mọi máy.");
}

function exportJsonBackup() {
  downloadFile("hanoi-travel-backup.json", JSON.stringify(state, null, 2), "application/json;charset=utf-8");
  showToast("Đã tải file sao lưu (.json)!");
}

// --- EVENTS ---
document.addEventListener("DOMContentLoaded", () => {
  renderAll();

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // Update banner actions
  document.getElementById("btnPullNewData").addEventListener("click", () => {
    const keepTheme = state.theme;
    state = defaultState();
    state.theme = keepTheme;
    saveState();
    renderAll();
    showToast("Đã nạp bản dữ liệu mới nhất từ GitHub!");
  });
  document.getElementById("btnDismissUpdate").addEventListener("click", () => {
    state.dataVersion = CURRENT_DATA_VERSION;
    saveState();
    checkDataVersionBanner();
  });

  // Header buttons
  document.getElementById("btnEditTripMeta").addEventListener("click", openTripMetaModal);
  document.getElementById("tripMetaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.tripMeta = {
      title: document.getElementById("metaTitle").value.trim() || "Travel Planner",
      destination: document.getElementById("metaDestination").value.trim(),
      badge: document.getElementById("metaBadge").value.trim() || "✈️",
      subtitle: document.getElementById("metaSubtitle").value.trim()
    };
    saveState();
    closeModal("tripMetaModal");
    renderAll();
    showToast("Đã cập nhật tiêu đề & thông tin chuyến đi!");
  });
  document.getElementById("btnNewBlankTrip").addEventListener("click", () => {
    if (!confirm("Xóa trắng lịch trình, quán ăn, xe, khách sạn hiện tại để bắt đầu lập kế hoạch cho chuyến du lịch mới? (Bạn nên tải sao lưu JSON trước nếu cần giữ bản cũ)")) return;
    state.itinerary = [];
    state.foods = [];
    state.wishlist = [];
    state.transport = { motorbike: [], car: [], coach: [] };
    state.hotels = [];
    state.tips = [];
    state.selectedHotelId = null;
    state.selectedTransportId = null;
    state.transportName = "";
    state.transportUnitPrice = 0;
    state.transportQty = 1;
    state.intercityCostPerPerson = 0;
    state.tripDays = 3;
    state.dayThemes = { 1: "Ngày 1", 2: "Ngày 2", 3: "Ngày 3" };
    state.activeDayFilter = "all";
    saveState();
    closeModal("syncModal");
    renderAll();
    openTripMetaModal();
    showToast("Đã tạo khung chuyến đi mới! Hãy nhập tiêu đề & điểm đến.");
  });
  document.getElementById("btnTheme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });
  document.getElementById("btnSyncModal").addEventListener("click", () => openModal("syncModal"));
  document.getElementById("btnExport").addEventListener("click", exportMarkdown);
  document.getElementById("btnPrint").addEventListener("click", () => window.print());

  // Sync modal actions
  document.getElementById("btnExportDataJs").addEventListener("click", exportDataJsForGitHub);
  document.getElementById("btnExportJson").addEventListener("click", exportJsonBackup);
  document.getElementById("inputImportJson").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = { ...defaultState(), ...imported };
        saveState();
        renderAll();
        closeModal("syncModal");
        showToast("Đã nhập dữ liệu sao lưu thành công!");
      } catch {
        showToast("File JSON không hợp lệ!");
      }
      e.target.value = "";
    };
    reader.readAsText(file, "utf-8");
  });

  const resetAllHandler = () => {
    if (!confirm("Nạp lại toàn bộ Lịch trình, Quán ăn, Thuê xe, Khách sạn từ file data.js gốc? (Các thay đổi chưa xuất sẽ bị ghi đè)")) return;
    const keepTheme = state.theme;
    state = defaultState();
    state.theme = keepTheme;
    saveState();
    closeModal("syncModal");
    renderAll();
    showToast("Đã khôi phục toàn bộ dữ liệu từ data.js!");
  };
  document.getElementById("btnResetAll").addEventListener("click", resetAllHandler);
  document.getElementById("btnHardReset").addEventListener("click", resetAllHandler);

  // Close any modal
  document.addEventListener("click", (e) => {
    const modalId = e.target.closest("[data-close-modal]")?.dataset.closeModal;
    if (modalId) closeModal(modalId);
  });

  // Trip controls
  document.getElementById("tripDays").addEventListener("input", (e) => setTripDays(e.target.value));
  document.getElementById("btnIncDay").addEventListener("click", addNewDay);
  document.getElementById("btnDecDay").addEventListener("click", () => {
    if (state.tripDays > 1) setTripDays(state.tripDays - 1);
  });
  document.getElementById("btnAddDayTop").addEventListener("click", addNewDay);
  document.getElementById("tripGuests").addEventListener("input", (e) => {
    state.tripGuests = Math.max(1, Number(e.target.value) || 1);
    saveState();
    updateHeaderStats();
    renderTransport();
    renderBudget();
  });
  document.getElementById("tripRooms").addEventListener("input", (e) => {
    state.tripRooms = Math.max(1, Number(e.target.value) || 1);
    saveState();
    updateHeaderStats();
    renderHotels();
    renderBudget();
  });
  document.getElementById("tripStart").addEventListener("change", (e) => {
    state.tripStart = e.target.value;
    saveState();
    renderItinerary();
  });

  // --- ITINERARY EVENTS ---
  document.getElementById("dayFilterBar").addEventListener("click", (e) => {
    if (e.target.closest('[data-action="quick-add-day"]')) {
      addNewDay();
      return;
    }
    const btn = e.target.closest("[data-day]");
    if (!btn) return;
    state.activeDayFilter = btn.dataset.day;
    renderItinerary();
  });
  document.getElementById("btnAddActivity").addEventListener("click", () => openActivityModal());
  document.getElementById("itineraryList").addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;
    if (action === "add-to-day") {
      openActivityModal({ day: Number(el.dataset.day) });
      return;
    }
    if (action === "remove-last-day") {
      const last = state.tripDays;
      const hasItems = state.itinerary.some((x) => x.day === last);
      if (hasItems && !confirm(`Ngày ${last} đang có hoạt động. Xóa Ngày ${last} và toàn bộ hoạt động trong ngày này?`)) return;
      state.itinerary = state.itinerary.filter((x) => x.day !== last);
      setTripDays(last - 1);
      showToast(`Đã xóa Ngày ${last}.`);
      return;
    }
    if (action === "edit-day-theme") {
      const dayNum = Number(el.dataset.day);
      const current = state.dayThemes[dayNum] || "";
      const next = prompt(`Nhập tiêu đề cho Ngày ${dayNum}:`, current);
      if (next !== null) {
        state.dayThemes[dayNum] = next.trim() || `Khám phá Ngày ${dayNum}`;
        saveState();
        renderItinerary();
        showToast(`Đã cập nhật tiêu đề Ngày ${dayNum}!`);
      }
      return;
    }
    const id = el.dataset.id;
    if (action === "toggle") {
      const item = state.itinerary.find((x) => x.id === id);
      if (item) item.done = !item.done;
      saveState();
      renderItinerary();
    } else if (action === "edit") {
      const item = state.itinerary.find((x) => x.id === id);
      if (item) openActivityModal(item);
    } else if (action === "delete") {
      state.itinerary = state.itinerary.filter((x) => x.id !== id);
      saveState();
      renderAll();
      showToast("Đã xóa hoạt động.");
    }
  });
  document.getElementById("activityForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("actId").value;
    const payload = {
      id: id || "act-" + Date.now(),
      day: Number(document.getElementById("actDay").value),
      time: document.getElementById("actTime").value,
      category: document.getElementById("actCategory").value,
      title: document.getElementById("actTitle").value.trim(),
      area: document.getElementById("actArea").value.trim(),
      cost: Math.max(0, Number(document.getElementById("actCost").value) || 0),
      address: document.getElementById("actAddress").value.trim(),
      note: document.getElementById("actNote").value.trim(),
      done: false
    };
    if (id) {
      const idx = state.itinerary.findIndex((x) => x.id === id);
      if (idx >= 0) { payload.done = state.itinerary[idx].done; state.itinerary[idx] = payload; }
      showToast("Đã cập nhật hoạt động!");
    } else {
      state.itinerary.push(payload);
      if (payload.day > state.tripDays) state.tripDays = payload.day;
      showToast(`Đã thêm "${payload.title}" vào Ngày ${payload.day}!`);
    }
    saveState();
    closeModal("activityModal");
    renderAll();
  });

  // --- FOOD EVENTS ---
  document.getElementById("btnAddFood").addEventListener("click", () => openFoodModal());
  document.getElementById("foodSearch").addEventListener("input", (e) => {
    state.foodQuery = e.target.value;
    renderFood();
  });
  document.getElementById("foodCategoryBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.activeFoodCat = btn.dataset.cat;
    document.querySelectorAll("#foodCategoryBar .chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    renderFood();
  });
  document.getElementById("foodGrid").addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-food-wish]");
    if (wishBtn) {
      const fid = wishBtn.dataset.foodWish;
      state.wishlist = state.wishlist.includes(fid) ? state.wishlist.filter((x) => x !== fid) : [...state.wishlist, fid];
      saveState();
      updateHeaderStats();
      renderFood();
      return;
    }
    const addBtn = e.target.closest("[data-food-add]");
    if (addBtn) {
      const f = state.foods.find((x) => x.id === addBtn.dataset.foodAdd);
      if (f) openActivityModal({
        day: 1, time: "12:00", category: f.category === "cafe" ? "cafe" : "food",
        title: `${f.name} (${f.dish})`, area: f.area, cost: f.costNum, address: f.address, note: f.desc
      });
      return;
    }
    const editBtn = e.target.closest("[data-food-edit]");
    if (editBtn) {
      const f = state.foods.find((x) => x.id === editBtn.dataset.foodEdit);
      if (f) openFoodModal(f);
      return;
    }
    const delBtn = e.target.closest("[data-food-del]");
    if (delBtn) {
      const fid = delBtn.dataset.foodDel;
      state.foods = state.foods.filter((x) => x.id !== fid);
      state.wishlist = state.wishlist.filter((x) => x !== fid);
      saveState();
      renderAll();
      showToast("Đã xóa quán ăn.");
    }
  });
  document.getElementById("foodForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("foodId").value;
    const costNum = Math.max(0, Number(document.getElementById("foodCostNum").value) || 0);
    const payload = {
      id: id || "f-" + Date.now(),
      name: document.getElementById("foodName").value.trim(),
      category: document.getElementById("foodCategory").value,
      dish: document.getElementById("foodDish").value.trim(),
      badge: document.getElementById("foodBadge").value.trim(),
      area: document.getElementById("foodArea").value.trim(),
      hours: document.getElementById("foodHours").value.trim(),
      address: document.getElementById("foodAddress").value.trim(),
      price: document.getElementById("foodPriceLabel").value.trim() || formatVND(costNum),
      costNum,
      desc: document.getElementById("foodDesc").value.trim()
    };
    if (id) {
      const idx = state.foods.findIndex((x) => x.id === id);
      if (idx >= 0) state.foods[idx] = payload;
      showToast("Đã cập nhật quán ăn!");
    } else {
      state.foods.unshift(payload);
      showToast(`Đã thêm quán "${payload.name}"!`);
    }
    saveState();
    closeModal("foodModal");
    renderAll();
  });

  // --- TRANSPORT EVENTS ---
  document.getElementById("btnAddTransport").addEventListener("click", () => openTransportModal());
  document.getElementById("transportCategoryBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tcat]");
    if (!btn) return;
    state.activeTransportCat = btn.dataset.tcat;
    document.querySelectorAll("#transportCategoryBar .chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    renderTransport();
  });
  document.getElementById("calcTransportName").addEventListener("input", (e) => {
    state.transportName = e.target.value;
    saveState();
    renderBudget();
  });
  document.getElementById("calcTransportUnitPrice").addEventListener("input", (e) => {
    state.transportUnitPrice = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateHeaderStats();
    document.getElementById("calcTransportTotal").textContent = formatVND(calcTransportCost());
    renderBudget();
  });
  document.getElementById("calcTransportQty").addEventListener("input", (e) => {
    state.transportQty = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateHeaderStats();
    document.getElementById("calcTransportTotal").textContent = formatVND(calcTransportCost());
    renderBudget();
  });
  document.getElementById("calcIntercity").addEventListener("input", (e) => {
    state.intercityCostPerPerson = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateHeaderStats();
    document.getElementById("calcTransportTotal").textContent = formatVND(calcTransportCost());
    renderBudget();
  });
  document.getElementById("transportGrid").addEventListener("click", (e) => {
    const sel = e.target.closest("[data-trans-select]");
    if (sel) {
      const cat = sel.dataset.transCat;
      const item = (state.transport[cat] || []).find((x) => x.id === sel.dataset.transSelect);
      if (item) {
        state.selectedTransportId = item.id;
        state.transportName = item.name;
        state.transportUnitPrice = Number(item.dailyCost) || 0;
        saveState();
        renderAll();
        showToast(`Đã chọn "${item.name}" vào ngân sách!`);
      }
      return;
    }
    const ed = e.target.closest("[data-trans-edit]");
    if (ed) {
      const cat = ed.dataset.transCat;
      const item = (state.transport[cat] || []).find((x) => x.id === ed.dataset.transEdit);
      if (item) openTransportModal(item, cat);
      return;
    }
    const del = e.target.closest("[data-trans-del]");
    if (del) {
      const cat = del.dataset.transCat;
      const id = del.dataset.transDel;
      state.transport[cat] = (state.transport[cat] || []).filter((x) => x.id !== id);
      if (state.selectedTransportId === id) state.selectedTransportId = null;
      saveState();
      renderAll();
      showToast("Đã xóa dịch vụ thuê xe.");
    }
  });
  document.getElementById("transportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("transId").value;
    const oldCat = document.getElementById("transOldCat").value;
    const newCat = document.getElementById("transCat").value;
    const dailyCost = Math.max(0, Number(document.getElementById("transDailyCost").value) || 0);
    const payload = {
      id: id || "tr-" + Date.now(),
      name: document.getElementById("transName").value.trim(),
      area: document.getElementById("transArea").value.trim(),
      types: document.getElementById("transTypes").value.trim(),
      priceLabel: document.getElementById("transPriceLabel").value.trim() || formatVND(dailyCost),
      dailyCost,
      deposit: document.getElementById("transDeposit").value.trim(),
      highlights: document.getElementById("transHighlights").value.split("\n").map((s) => s.trim()).filter(Boolean),
      tip: document.getElementById("transTip").value.trim()
    };
    if (!state.transport[newCat]) state.transport[newCat] = [];
    if (id && oldCat) {
      if (oldCat === newCat) {
        const idx = state.transport[newCat].findIndex((x) => x.id === id);
        if (idx >= 0) state.transport[newCat][idx] = payload;
      } else {
        state.transport[oldCat] = (state.transport[oldCat] || []).filter((x) => x.id !== id);
        state.transport[newCat].unshift(payload);
      }
      if (state.selectedTransportId === id) {
        state.transportName = payload.name;
        state.transportUnitPrice = payload.dailyCost;
      }
      showToast("Đã cập nhật dịch vụ thuê xe!");
    } else {
      state.transport[newCat].unshift(payload);
      state.activeTransportCat = newCat;
      showToast(`Đã thêm "${payload.name}"!`);
    }
    saveState();
    closeModal("transportModal");
    renderAll();
  });

  // --- HOTEL EVENTS ---
  document.getElementById("btnAddHotel").addEventListener("click", () => openHotelModal());
  document.getElementById("hotelFilterBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hfilter]");
    if (!btn) return;
    state.activeHotelFilter = btn.dataset.hfilter;
    document.querySelectorAll("#hotelFilterBar .chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    renderHotels();
  });
  document.getElementById("hotelGrid").addEventListener("click", (e) => {
    const sel = e.target.closest("[data-hotel-select]");
    if (sel) {
      state.selectedHotelId = sel.dataset.hotelSelect;
      saveState();
      renderAll();
      const h = state.hotels.find((x) => x.id === state.selectedHotelId);
      if (h) showToast(`Đã chọn ${h.name} vào Ngân sách!`);
      return;
    }
    const ed = e.target.closest("[data-hotel-edit]");
    if (ed) {
      const h = state.hotels.find((x) => x.id === ed.dataset.hotelEdit);
      if (h) openHotelModal(h);
      return;
    }
    const del = e.target.closest("[data-hotel-del]");
    if (del) {
      const hid = del.dataset.hotelDel;
      state.hotels = state.hotels.filter((x) => x.id !== hid);
      if (state.selectedHotelId === hid) state.selectedHotelId = null;
      saveState();
      renderAll();
      showToast("Đã xóa khách sạn.");
    }
  });
  document.getElementById("hotelForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("hotelId").value;
    const tier = document.getElementById("hotelTier").value;
    const pricePerNight = Math.max(0, Number(document.getElementById("hotelPricePerNight").value) || 0);
    const payload = {
      id: id || "h-" + Date.now(),
      name: document.getElementById("hotelName").value.trim(),
      tier,
      tierLabel: document.getElementById("hotelTierLabel").value.trim() || TIER_DEFAULT_LABELS[tier],
      area: document.getElementById("hotelArea").value.trim(),
      pricePerNight,
      priceRange: document.getElementById("hotelPriceRange").value.trim() || formatVND(pricePerNight) + "/đêm",
      address: document.getElementById("hotelAddress").value.trim(),
      distance: document.getElementById("hotelDistance").value.trim(),
      amenities: document.getElementById("hotelAmenities").value.split(",").map((s) => s.trim()).filter(Boolean),
      desc: document.getElementById("hotelDesc").value.trim()
    };
    if (id) {
      const idx = state.hotels.findIndex((x) => x.id === id);
      if (idx >= 0) state.hotels[idx] = payload;
      showToast("Đã cập nhật khách sạn!");
    } else {
      state.hotels.unshift(payload);
      showToast(`Đã thêm khách sạn "${payload.name}"!`);
    }
    saveState();
    closeModal("hotelModal");
    renderAll();
  });

  // --- BUDGET, CHECKLIST & TIPS ---
  document.getElementById("extraBudget").addEventListener("input", (e) => {
    state.extraBudget = Math.max(0, Number(e.target.value) || 0);
    saveState();
    updateHeaderStats();
    renderBudget();
  });
  document.getElementById("packingList").addEventListener("click", (e) => {
    const tog = e.target.closest("[data-pack-toggle]");
    if (tog) {
      const p = state.packing.find((x) => x.id === tog.dataset.packToggle);
      if (p) p.done = !p.done;
      saveState();
      renderBudget();
      return;
    }
    const del = e.target.closest("[data-pack-del]");
    if (del) {
      state.packing = state.packing.filter((x) => x.id !== del.dataset.packDel);
      saveState();
      renderBudget();
    }
  });
  document.getElementById("addPackingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("newPackingInput");
    const text = inp.value.trim();
    if (!text) return;
    state.packing.push({ id: "pack-" + Date.now(), text, done: false });
    inp.value = "";
    saveState();
    renderBudget();
  });
  document.getElementById("btnAddTip").addEventListener("click", () => openTipModal());
  document.getElementById("tipsList").addEventListener("click", (e) => {
    const ed = e.target.closest("[data-tip-edit]");
    if (ed) {
      const t = state.tips.find((x) => x.id === ed.dataset.tipEdit);
      if (t) openTipModal(t);
      return;
    }
    const del = e.target.closest("[data-tip-del]");
    if (del) {
      state.tips = state.tips.filter((x) => x.id !== del.dataset.tipDel);
      saveState();
      renderBudget();
      showToast("Đã xóa mẹo du lịch.");
    }
  });
  document.getElementById("tipForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("tipId").value;
    const payload = {
      id: id || "tip-" + Date.now(),
      title: document.getElementById("tipTitle").value.trim(),
      text: document.getElementById("tipText").value.trim()
    };
    if (id) {
      const idx = state.tips.findIndex((x) => x.id === id);
      if (idx >= 0) state.tips[idx] = payload;
      showToast("Đã cập nhật mẹo du lịch!");
    } else {
      state.tips.push(payload);
      showToast("Đã thêm mẹo du lịch!");
    }
    saveState();
    closeModal("tipModal");
    renderBudget();
  });
});
