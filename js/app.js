/* ==========================================================================
   Han Guuk Kwan (한국관 · 韓國館) — Interactive Menu, Order Bag & Trilingual UI
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.HGK_DATA;
  if (!DATA) return;

  const state = {
    lang: loadStored("hgk-lang", "ko"),
    category: "all",
    trait: "all",
    query: "",
    bagMode: "dinein",
    bag: loadJson("hgk-bag", []),
    bagNote: loadStored("hgk-bag-note", ""),
    modal: {
      item: null,
      sizeIndex: 0,
      extras: new Set(),
      qty: 1
    }
  };

  if (!DATA.ui[state.lang]) state.lang = "ko";

  // DOM References
  const dom = {
    langBtns: document.querySelectorAll(".lang-opt"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileNavToggle: document.getElementById("mobile-nav-toggle"),
    siteNav: document.getElementById("site-nav"),

    liveStatusPill: document.getElementById("live-status-pill"),
    liveStatusText: document.getElementById("live-status-text"),
    melbourneClock: document.getElementById("melbourne-clock"),

    signaturesGrid: document.getElementById("signatures-grid"),
    combosGrid: document.getElementById("combos-grid"),
    categoryTabs: document.getElementById("category-tabs"),
    menuSections: document.getElementById("menu-sections"),
    menuSearch: document.getElementById("menu-search"),
    traitBtns: document.querySelectorAll(".trait-pill"),

    copyAddressBtn: document.getElementById("copy-address-btn"),
    reserveForm: document.getElementById("reservation-form"),
    reserveSuccess: document.getElementById("reserve-success"),
    reserveSummaryLine: document.getElementById("reserve-summary-line"),
    resName: document.getElementById("res-name"),
    resPhone: document.getElementById("res-phone"),
    resDate: document.getElementById("res-date"),
    resTime: document.getElementById("res-time"),
    resGuests: document.getElementById("res-guests"),
    resNote: document.getElementById("res-note"),

    // Modal
    dishModal: document.getElementById("dish-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalMedia: document.getElementById("modal-media"),
    modalImg: document.getElementById("modal-dish-img"),
    modalSub: document.getElementById("modal-dish-sub"),
    modalTitle: document.getElementById("modal-dish-title"),
    modalBadges: document.getElementById("modal-dish-badges"),
    modalDesc: document.getElementById("modal-dish-desc"),
    modalSizesGroup: document.getElementById("modal-sizes-group"),
    modalSizesList: document.getElementById("modal-sizes-list"),
    modalExtrasGroup: document.getElementById("modal-extras-group"),
    modalExtrasList: document.getElementById("modal-extras-list"),
    modalAllergen: document.getElementById("modal-dish-allergen"),
    modalQtyMinus: document.getElementById("modal-qty-minus"),
    modalQtyPlus: document.getElementById("modal-qty-plus"),
    modalQtyVal: document.getElementById("modal-qty-val"),
    modalConfirmAdd: document.getElementById("modal-confirm-add"),
    modalTotalPrice: document.getElementById("modal-total-price"),

    // Bag Drawer
    bagOpenBtn: document.getElementById("bag-open-btn"),
    bagCloseBtn: document.getElementById("bag-close-btn"),
    bagDrawer: document.getElementById("bag-drawer"),
    bagCount: document.getElementById("bag-count"),
    bagModeBtns: document.querySelectorAll(".mode-btn"),
    bagItemsList: document.getElementById("bag-items-list"),
    bagKitchenNote: document.getElementById("bag-kitchen-note"),
    bagSubtotal: document.getElementById("bag-subtotal"),
    bagClearBtn: document.getElementById("bag-clear-btn"),
    bagCopyBtn: document.getElementById("bag-copy-btn"),

    toast: document.getElementById("toast"),
    year: document.getElementById("year")
  };

  let toastTimer = null;

  /* ---------------- Storage Helpers ---------------- */
  function loadStored(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStored(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (_) {}
  }

  /* ---------------- Utilities ---------------- */
  function t(key) {
    return (DATA.ui[state.lang] && DATA.ui[state.lang][key]) || DATA.ui.ko[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAud(num) {
    return "$" + Number(num || 0).toFixed(2);
  }

  function getDisplayPrice(item) {
    if (Array.isArray(item.sizes) && item.sizes.length) {
      const min = Math.min(...item.sizes.map((s) => s.price));
      return {
        main: formatAud(min) + "~",
        sizes: item.sizes.map((s) => `${s.code} $${s.price}`).join(" · ")
      };
    }
    return { main: formatAud(item.price), sizes: "" };
  }

  function getSpiceText(level) {
    if (!level) return "";
    return "🌶️".repeat(Math.min(level, 3));
  }

  function buildBadgesHtml(item) {
    const badges = [];
    if (item.signature) {
      badges.push(`<span class="badge badge-sig">${escapeHtml(t("badgeSignature"))}</span>`);
    }
    if (item.spicy > 0) {
      badges.push(
        `<span class="badge badge-spicy">${getSpiceText(item.spicy)} ${escapeHtml(t("badgeSpicy"))}</span>`
      );
    }
    if (item.vegOption) {
      badges.push(`<span class="badge badge-veg">${escapeHtml(t("badgeVeg"))}</span>`);
    }
    if (item.sharing) {
      badges.push(`<span class="badge badge-share">${escapeHtml(t("badgeShare"))}</span>`);
    }
    return badges.join("");
  }

  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  /* ---------------- Live Melbourne Status Clock ---------------- */
  function updateMelbourneStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-AU", {
        timeZone: DATA.restaurant.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const h = parseInt(parts.find((p) => p.type === "hour").value, 10);
      const m = parseInt(parts.find((p) => p.type === "minute").value, 10);
      const decimalHour = h + m / 60;

      const formattedTime = new Intl.DateTimeFormat("en-AU", {
        timeZone: DATA.restaurant.timezone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      }).format(now);

      const hrs = DATA.restaurant.hours;
      dom.liveStatusPill.classList.remove("is-break", "is-closed");

      if (decimalHour >= hrs.lunchStart && decimalHour < hrs.lunchEnd) {
        dom.liveStatusText.textContent = t("statusOpenLunch");
      } else if (decimalHour >= hrs.dinnerStart && decimalHour < hrs.dinnerEnd) {
        dom.liveStatusText.textContent = t("statusOpenDinner");
      } else if (decimalHour >= hrs.lunchEnd && decimalHour < hrs.dinnerStart) {
        dom.liveStatusPill.classList.add("is-break");
        dom.liveStatusText.textContent = t("statusBreak");
      } else {
        dom.liveStatusPill.classList.add("is-closed");
        dom.liveStatusText.textContent = t("statusClosed");
      }

      dom.melbourneClock.textContent = `${t("melbourneTimePrefix")} ${formattedTime}`;
    } catch (_) {
      dom.liveStatusText.textContent = t("statusOpenLunch");
    }
  }

  /* ---------------- Trilingual UI Translation ---------------- */
  function applyLanguage() {
    document.documentElement.lang = state.lang;

    dom.langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (DATA.ui[state.lang][key] !== undefined) {
        el.textContent = t(key);
      }
    });

    // Update placeholders
    if (dom.menuSearch) dom.menuSearch.placeholder = t("searchPlaceholder");
    if (dom.resName) dom.resName.placeholder = t("reserveNamePh");
    if (dom.resPhone) dom.resPhone.placeholder = t("reservePhonePh");
    if (dom.resNote) dom.resNote.placeholder = t("reserveNotePh");
    if (dom.bagKitchenNote) dom.bagKitchenNote.placeholder = t("bagNotePh");

    updateMelbourneStatus();
    renderSignatures();
    renderCombos();
    renderCategoryTabs();
    renderMenu();
    renderBag();
    if (!dom.dishModal.hidden && state.modal.item) {
      renderModalContent();
    }
  }

  /* ---------------- Signatures Visual Showcase ---------------- */
  function renderSignatures() {
    const sigItems = DATA.items.filter((i) => i.featuredPhoto);
    dom.signaturesGrid.innerHTML = sigItems
      .map((item) => {
        const localized = item[state.lang];
        const priceInfo = getDisplayPrice(item);
        const actionLabel = item.sizes || (item.extras && item.extras.length) ? t("chooseOptionBtn") : t("addBtn");

        return `
          <article class="sig-card" data-open-dish="${escapeHtml(item.id)}" tabindex="0" role="button">
            <div class="sig-photo-wrap">
              <img src="${escapeHtml(item.featuredPhoto)}" alt="${escapeHtml(localized.name)}" loading="lazy" />
              <span class="sig-price-pill">${escapeHtml(priceInfo.main)}</span>
            </div>
            <div class="sig-body">
              <span class="sig-sub">${escapeHtml(item.subLabel)}</span>
              <h3 class="sig-name">${escapeHtml(localized.name)}</h3>
              <p class="sig-desc">${escapeHtml(localized.desc)}</p>
              <div class="sig-footer">
                <div class="badge-row">${buildBadgesHtml(item)}</div>
                <button type="button" class="quick-add-btn" data-quick-add="${escapeHtml(item.id)}">+ ${escapeHtml(actionLabel)}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------------- Combos & Half-and-Half Spotlight ---------------- */
  function renderCombos() {
    const comboItems = DATA.items.filter((i) => i.featuredCombo);
    dom.combosGrid.innerHTML = comboItems
      .map((item) => {
        const localized = item[state.lang];
        const priceInfo = getDisplayPrice(item);
        const actionLabel = item.sizes || (item.extras && item.extras.length) ? t("chooseOptionBtn") : t("addBtn");

        return `
          <article class="combo-card" data-open-dish="${escapeHtml(item.id)}" tabindex="0" role="button">
            <div>
              <div class="combo-top">
                <div>
                  <span class="combo-kicker">${escapeHtml(item.subLabel)}</span>
                  <h3 class="combo-name">${escapeHtml(localized.name)}</h3>
                </div>
                <span class="combo-price">${escapeHtml(priceInfo.main)}</span>
              </div>
              <p class="combo-desc">${escapeHtml(localized.desc)}</p>
            </div>
            <div class="combo-foot">
              <div class="badge-row">${buildBadgesHtml(item)}</div>
              <button type="button" class="quick-add-btn" data-quick-add="${escapeHtml(item.id)}">+ ${escapeHtml(actionLabel)}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------------- Category Tabs ---------------- */
  function renderCategoryTabs() {
    dom.categoryTabs.innerHTML = DATA.categories
      .map((cat) => {
        const active = cat.id === state.category;
        return `
          <button
            type="button"
            class="cat-tab ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active ? "true" : "false"}"
            data-category="${escapeHtml(cat.id)}"
          >
            ${escapeHtml(cat[state.lang])}
          </button>
        `;
      })
      .join("");
  }

  /* ---------------- Menu Filtering & Rendering ---------------- */
  function matchesFilters(item) {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.trait === "signature" && !item.signature) return false;
    if (state.trait === "spicy" && item.spicy <= 0) return false;
    if (state.trait === "veg" && !item.vegOption) return false;
    if (state.trait === "share" && !item.sharing) return false;

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      const haystack = [
        item.subLabel,
        item.ko.name,
        item.ko.desc,
        item.en.name,
        item.en.desc,
        item.zh.name,
        item.zh.desc
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  }

  function renderMenu() {
    const filtered = DATA.items.filter(matchesFilters);

    if (!filtered.length) {
      dom.menuSections.innerHTML = `
        <div class="empty-state">
          <h4>${escapeHtml(t("emptyStateTitle"))}</h4>
          <p>${escapeHtml(t("emptyStateDesc"))}</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">
            ${escapeHtml(t("resetFiltersBtn"))}
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "all";
          state.trait = "all";
          state.query = "";
          dom.menuSearch.value = "";
          dom.traitBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.trait === "all"));
          renderCategoryTabs();
          renderMenu();
        });
      }
      return;
    }

    const categoriesToRender =
      state.category === "all"
        ? DATA.categories.filter((c) => c.id !== "all")
        : DATA.categories.filter((c) => c.id === state.category);

    const blocksHtml = categoriesToRender
      .map((cat) => {
        const itemsInCat = filtered.filter((i) => i.category === cat.id);
        if (!itemsInCat.length) return "";

        const cardsHtml = itemsInCat
          .map((item) => {
            const localized = item[state.lang];
            const priceInfo = getDisplayPrice(item);
            const actionLabel = item.sizes || (item.extras && item.extras.length) ? t("chooseOptionBtn") : t("addBtn");

            return `
              <article class="dish-card" data-open-dish="${escapeHtml(item.id)}" tabindex="0" role="button">
                <div>
                  <div class="dish-head">
                    <div>
                      <span class="dish-sub">${escapeHtml(item.subLabel)}</span>
                      <h4 class="dish-name">${escapeHtml(localized.name)}</h4>
                    </div>
                    <div class="dish-price">
                      ${escapeHtml(priceInfo.main)}
                      ${priceInfo.sizes ? `<span class="dish-price-sizes">${escapeHtml(priceInfo.sizes)}</span>` : ""}
                    </div>
                  </div>
                  <p class="dish-desc">${escapeHtml(localized.desc)}</p>
                </div>
                <div class="dish-foot">
                  <div class="badge-row">${buildBadgesHtml(item)}</div>
                  <button type="button" class="quick-add-btn" data-quick-add="${escapeHtml(item.id)}">+ ${escapeHtml(actionLabel)}</button>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <div class="menu-category-block">
            <div class="menu-category-heading">
              <h3>${escapeHtml(cat[state.lang])}</h3>
              <span class="cat-count">${itemsInCat.length}</span>
            </div>
            <div class="menu-grid">${cardsHtml}</div>
          </div>
        `;
      })
      .join("");

    dom.menuSections.innerHTML = blocksHtml;
  }

  /* ---------------- Dish Detail Modal ---------------- */
  function openDishModal(dishId) {
    const item = DATA.items.find((i) => i.id === dishId);
    if (!item) return;

    state.modal.item = item;
    state.modal.sizeIndex = 0;
    state.modal.extras = new Set();
    state.modal.qty = 1;

    renderModalContent();
    dom.dishModal.hidden = false;
    document.body.style.overflow = "hidden";
    dom.modalCloseBtn.focus();
  }

  function closeDishModal() {
    dom.dishModal.hidden = true;
    state.modal.item = null;
    if (dom.bagDrawer.hidden) document.body.style.overflow = "";
  }

  function computeModalUnitPrice() {
    const item = state.modal.item;
    if (!item) return 0;
    let base = Array.isArray(item.sizes) && item.sizes.length
      ? item.sizes[state.modal.sizeIndex].price
      : item.price;

    state.modal.extras.forEach((extraId) => {
      const ex = DATA.extrasCatalog[extraId];
      if (ex) base += ex.price;
    });

    return base;
  }

  function updateModalTotal() {
    const total = computeModalUnitPrice() * state.modal.qty;
    dom.modalQtyVal.textContent = String(state.modal.qty);
    dom.modalTotalPrice.textContent = formatAud(total);
  }

  function renderModalContent() {
    const item = state.modal.item;
    if (!item) return;
    const localized = item[state.lang];

    if (item.featuredPhoto) {
      dom.modalImg.src = item.featuredPhoto;
      dom.modalImg.alt = localized.name;
      dom.modalMedia.hidden = false;
    } else {
      dom.modalMedia.hidden = true;
    }

    dom.modalSub.textContent = item.subLabel;
    dom.modalTitle.textContent = localized.name;
    dom.modalBadges.innerHTML = buildBadgesHtml(item);
    dom.modalDesc.textContent = localized.desc;
    dom.modalAllergen.textContent = item.allergens[state.lang] || "";

    // Sizes
    if (Array.isArray(item.sizes) && item.sizes.length) {
      dom.modalSizesGroup.hidden = false;
      const labelField = state.lang === "ko" ? "labelKo" : state.lang === "zh" ? "labelZh" : "labelEn";
      dom.modalSizesList.innerHTML = item.sizes
        .map(
          (sz, idx) => `
            <button type="button" class="size-opt ${idx === state.modal.sizeIndex ? "is-selected" : ""}" data-size-idx="${idx}">
              <strong>${escapeHtml(sz[labelField])}</strong>
              <span>${escapeHtml(formatAud(sz.price))}</span>
            </button>
          `
        )
        .join("");
    } else {
      dom.modalSizesGroup.hidden = true;
      dom.modalSizesList.innerHTML = "";
    }

    // Extras
    if (Array.isArray(item.extras) && item.extras.length) {
      dom.modalExtrasGroup.hidden = false;
      dom.modalExtrasList.innerHTML = item.extras
        .map((extraId) => {
          const ex = DATA.extrasCatalog[extraId];
          if (!ex) return "";
          const checked = state.modal.extras.has(extraId) ? "checked" : "";
          const priceStr = ex.price > 0 ? `+${formatAud(ex.price)}` : "Free";
          return `
            <label class="extra-row">
              <span>
                <input type="checkbox" data-extra-id="${escapeHtml(extraId)}" ${checked} />
                ${escapeHtml(ex[state.lang])}
              </span>
              <strong>${escapeHtml(priceStr)}</strong>
            </label>
          `;
        })
        .join("");
    } else {
      dom.modalExtrasGroup.hidden = true;
      dom.modalExtrasList.innerHTML = "";
    }

    updateModalTotal();
  }

  /* ---------------- Order Bag Logic ---------------- */
  function addToBag(item, sizeObj, extraIds, qty) {
    const extrasSorted = [...extraIds].sort();
    const key = [item.id, sizeObj ? sizeObj.code : "std", extrasSorted.join(",")].join("|");

    let unitPrice = sizeObj ? sizeObj.price : item.price;
    extrasSorted.forEach((eid) => {
      const ex = DATA.extrasCatalog[eid];
      if (ex) unitPrice += ex.price;
    });

    const existing = state.bag.find((entry) => entry.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.bag.push({
        key,
        dishId: item.id,
        sizeCode: sizeObj ? sizeObj.code : null,
        extras: extrasSorted,
        unitPrice,
        qty
      });
    }

    saveJson("hgk-bag", state.bag);
    renderBag();
    showToast(`✓ ${item[state.lang].name}`);
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, entry) => sum + entry.qty, 0);
    const totalPrice = state.bag.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);

    dom.bagCount.textContent = String(totalCount);
    dom.bagSubtotal.textContent = formatAud(totalPrice);
    dom.bagKitchenNote.value = state.bagNote;

    if (!state.bag.length) {
      dom.bagItemsList.innerHTML = `
        <div class="bag-empty">
          <h4>${escapeHtml(t("bagEmptyTitle"))}</h4>
          <p>${escapeHtml(t("bagEmptyDesc"))}</p>
        </div>
      `;
      return;
    }

    dom.bagItemsList.innerHTML = state.bag
      .map((entry) => {
        const dish = DATA.items.find((i) => i.id === entry.dishId);
        if (!dish) return "";

        const metaParts = [];
        if (entry.sizeCode && dish.sizes) {
          const sz = dish.sizes.find((s) => s.code === entry.sizeCode);
          if (sz) {
            const lf = state.lang === "ko" ? "labelKo" : state.lang === "zh" ? "labelZh" : "labelEn";
            metaParts.push(sz[lf]);
          }
        }
        entry.extras.forEach((eid) => {
          const ex = DATA.extrasCatalog[eid];
          if (ex) metaParts.push(ex[state.lang]);
        });

        return `
          <div class="bag-item" data-bag-key="${escapeHtml(entry.key)}">
            <div class="bag-item-top">
              <span class="bag-item-name">${escapeHtml(dish[state.lang].name)}</span>
              <span class="bag-item-price">${escapeHtml(formatAud(entry.unitPrice * entry.qty))}</span>
            </div>
            ${metaParts.length ? `<div class="bag-item-meta">${escapeHtml(metaParts.join(" · "))}</div>` : ""}
            <div class="bag-item-controls">
              <div class="mini-stepper">
                <button type="button" data-bag-dec="${escapeHtml(entry.key)}" aria-label="Decrease">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-bag-inc="${escapeHtml(entry.key)}" aria-label="Increase">+</button>
              </div>
              <button type="button" class="bag-remove-btn" data-bag-remove="${escapeHtml(entry.key)}">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openBagDrawer() {
    if (dom.toast) {
      dom.toast.hidden = true;
      clearTimeout(toastTimer);
    }
    dom.bagDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    dom.bagCloseBtn.focus();
  }

  function closeBagDrawer() {
    dom.bagDrawer.hidden = true;
    if (dom.dishModal.hidden) document.body.style.overflow = "";
  }

  function buildOrderSummaryText() {
    const modeLabel = state.bagMode === "takeaway" ? t("bagModeTakeaway") : t("bagModeDineIn");
    const lines = [
      `[Han Guuk Kwan · 한국관] (${modeLabel})`,
      "------------------------------"
    ];

    let total = 0;
    state.bag.forEach((entry) => {
      const dish = DATA.items.find((i) => i.id === entry.dishId);
      if (!dish) return;
      const lineTotal = entry.unitPrice * entry.qty;
      total += lineTotal;

      const opts = [];
      if (entry.sizeCode) opts.push(entry.sizeCode);
      entry.extras.forEach((eid) => {
        const ex = DATA.extrasCatalog[eid];
        if (ex) opts.push(ex[state.lang]);
      });

      const optStr = opts.length ? ` (${opts.join(", ")})` : "";
      lines.push(`• ${dish.ko.name} / ${dish.en.name}${optStr} x${entry.qty} — ${formatAud(lineTotal)}`);
    });

    lines.push("------------------------------");
    lines.push(`Total: ${formatAud(total)} AUD`);
    if (state.bagNote.trim()) {
      lines.push(`Note: ${state.bagNote.trim()}`);
    }
    return lines.join("\n");
  }

  /* ---------------- Event Listeners ---------------- */
  function bindEvents() {
    // Language Switcher
    dom.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveStored("hgk-lang", state.lang);
        applyLanguage();
      });
    });

    // Theme Toggle
    dom.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      saveStored("hgk-theme", next);
    });

    // Mobile Navigation
    dom.mobileNavToggle.addEventListener("click", () => {
      const isOpen = dom.siteNav.classList.toggle("is-open");
      dom.mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
    });

    dom.siteNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        dom.siteNav.classList.remove("is-open");
        dom.mobileNavToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Search & Trait Filter
    dom.menuSearch.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderMenu();
    });

    dom.traitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.trait = btn.dataset.trait;
        dom.traitBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderMenu();
      });
    });

    // Category Tabs (delegated)
    dom.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".cat-tab");
      if (!tab) return;
      state.category = tab.dataset.category;
      renderCategoryTabs();
      renderMenu();
    });

    // Dish card click & Quick Add (delegated across Signatures, Combos, Full Menu)
    [dom.signaturesGrid, dom.combosGrid, dom.menuSections].forEach((container) => {
      container.addEventListener("click", (e) => {
        const quickBtn = e.target.closest("[data-quick-add]");
        if (quickBtn) {
          e.stopPropagation();
          const dish = DATA.items.find((i) => i.id === quickBtn.dataset.quickAdd);
          if (!dish) return;
          if ((dish.sizes && dish.sizes.length) || (dish.extras && dish.extras.length)) {
            openDishModal(dish.id);
          } else {
            addToBag(dish, null, [], 1);
          }
          return;
        }

        const card = e.target.closest("[data-open-dish]");
        if (card) {
          openDishModal(card.dataset.openDish);
        }
      });

      container.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const card = e.target.closest("[data-open-dish]");
        if (card && e.target === card) {
          e.preventDefault();
          openDishModal(card.dataset.openDish);
        }
      });
    });

    // Modal Interactions
    dom.modalCloseBtn.addEventListener("click", closeDishModal);
    dom.dishModal.addEventListener("click", (e) => {
      if (e.target === dom.dishModal) closeDishModal();
    });

    dom.modalSizesList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-size-idx]");
      if (!btn) return;
      state.modal.sizeIndex = Number(btn.dataset.sizeIdx);
      dom.modalSizesList.querySelectorAll(".size-opt").forEach((el, idx) => {
        el.classList.toggle("is-selected", idx === state.modal.sizeIndex);
      });
      updateModalTotal();
    });

    dom.modalExtrasList.addEventListener("change", (e) => {
      const input = e.target.closest("input[data-extra-id]");
      if (!input) return;
      if (input.checked) {
        state.modal.extras.add(input.dataset.extraId);
      } else {
        state.modal.extras.delete(input.dataset.extraId);
      }
      updateModalTotal();
    });

    dom.modalQtyMinus.addEventListener("click", () => {
      if (state.modal.qty > 1) {
        state.modal.qty -= 1;
        updateModalTotal();
      }
    });

    dom.modalQtyPlus.addEventListener("click", () => {
      state.modal.qty += 1;
      updateModalTotal();
    });

    dom.modalConfirmAdd.addEventListener("click", () => {
      const item = state.modal.item;
      if (!item) return;
      const sizeObj = Array.isArray(item.sizes) && item.sizes.length
        ? item.sizes[state.modal.sizeIndex]
        : null;
      addToBag(item, sizeObj, state.modal.extras, state.modal.qty);
      closeDishModal();
    });

    // Order Bag Drawer
    dom.bagOpenBtn.addEventListener("click", openBagDrawer);
    dom.bagCloseBtn.addEventListener("click", closeBagDrawer);
    dom.bagDrawer.addEventListener("click", (e) => {
      if (e.target === dom.bagDrawer) closeBagDrawer();
    });

    dom.bagModeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bagMode = btn.dataset.mode;
        dom.bagModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    dom.bagItemsList.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-bag-inc]");
      const dec = e.target.closest("[data-bag-dec]");
      const rem = e.target.closest("[data-bag-remove]");

      if (inc) {
        const entry = state.bag.find((b) => b.key === inc.dataset.bagInc);
        if (entry) entry.qty += 1;
      } else if (dec) {
        const idx = state.bag.findIndex((b) => b.key === dec.dataset.bagDec);
        if (idx > -1) {
          if (state.bag[idx].qty > 1) state.bag[idx].qty -= 1;
          else state.bag.splice(idx, 1);
        }
      } else if (rem) {
        state.bag = state.bag.filter((b) => b.key !== rem.dataset.bagRemove);
      } else {
        return;
      }

      saveJson("hgk-bag", state.bag);
      renderBag();
    });

    dom.bagKitchenNote.addEventListener("input", (e) => {
      state.bagNote = e.target.value;
      saveStored("hgk-bag-note", state.bagNote);
    });

    dom.bagClearBtn.addEventListener("click", () => {
      state.bag = [];
      state.bagNote = "";
      saveJson("hgk-bag", state.bag);
      saveStored("hgk-bag-note", "");
      renderBag();
    });

    dom.bagCopyBtn.addEventListener("click", async () => {
      if (!state.bag.length) return;
      const summary = buildOrderSummaryText();
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t("bagCopiedToast"));
      } catch (_) {
        showToast(t("bagCopiedToast"));
      }
    });

    // Copy Address
    dom.copyAddressBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.restaurant.address);
      } catch (_) {}
      const orig = t("copyAddressBtn");
      dom.copyAddressBtn.textContent = t("copiedText");
      setTimeout(() => {
        dom.copyAddressBtn.textContent = orig;
      }, 1800);
    });

    // Reservation Form
    dom.reserveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!dom.resName.value.trim() || !dom.resPhone.value.trim() || !dom.resDate.value) {
        dom.resName.reportValidity();
        dom.resPhone.reportValidity();
        dom.resDate.reportValidity();
        return;
      }

      const summary = `${dom.resDate.value} · ${dom.resTime.value} · ${dom.resGuests.value}명 / Guests — ${dom.resName.value.trim()} (${dom.resPhone.value.trim()})`;
      dom.reserveSummaryLine.textContent = summary;
      dom.reserveSuccess.hidden = false;
      dom.reserveForm.reset();
      setDefaultReservationDate();
    });

    // Escape key closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.dishModal.hidden) closeDishModal();
        if (!dom.bagDrawer.hidden) closeBagDrawer();
      }
    });
  }

  function setDefaultReservationDate() {
    if (!dom.resDate) return;
    const today = new Date();
    const iso = today.toISOString().split("T")[0];
    dom.resDate.min = iso;
    dom.resDate.value = iso;
  }

  /* ---------------- Init ---------------- */
  function init() {
    if (dom.year) dom.year.textContent = String(new Date().getFullYear());
    setDefaultReservationDate();
    bindEvents();
    applyLanguage();
    setInterval(updateMelbourneStatus, 60000);
  }

  init();
})();
