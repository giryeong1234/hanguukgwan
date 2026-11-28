/* ==========================================================================
   Han Guuk Kwan (한국관 · 韓國館) — Digital Menu Board Logic (KO / EN / ZH)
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
    activeDish: null
  };

  if (!DATA.ui[state.lang]) state.lang = "ko";

  const dom = {
    langBtns: document.querySelectorAll(".lang-opt"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileNavToggle: document.getElementById("mobile-nav-toggle"),
    siteNav: document.getElementById("site-nav"),

    liveStatusPill: document.getElementById("live-status-pill"),
    liveStatusText: document.getElementById("live-status-text"),
    melbourneClock: document.getElementById("melbourne-clock"),
    btnUber: document.getElementById("btn-ubereats"),
    btnDidi: document.getElementById("btn-didi"),

    signaturesGrid: document.getElementById("signatures-grid"),
    categoryTabs: document.getElementById("category-tabs"),
    menuSections: document.getElementById("menu-sections"),
    menuSearch: document.getElementById("menu-search"),
    traitBtns: document.querySelectorAll(".trait-pill"),

    copyAddressBtn: document.getElementById("copy-address-btn"),

    dishModal: document.getElementById("dish-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalMedia: document.getElementById("modal-media"),
    modalImg: document.getElementById("modal-dish-img"),
    modalSub: document.getElementById("modal-dish-sub"),
    modalTitle: document.getElementById("modal-dish-title"),
    modalPrice: document.getElementById("modal-dish-price"),
    modalBadges: document.getElementById("modal-dish-badges"),
    modalDesc: document.getElementById("modal-dish-desc"),
    modalSizesGroup: document.getElementById("modal-sizes-group"),
    modalSizesList: document.getElementById("modal-sizes-list"),
    modalAllergen: document.getElementById("modal-dish-allergen"),

    year: document.getElementById("year")
  };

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
    const n = Number(num || 0);
    return Number.isInteger(n) ? "$" + n : "$" + n.toFixed(2);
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

  function updateMelbourneStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-AU", {
        timeZone: DATA.restaurant.timezone,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const weekdayStr = parts.find((p) => p.type === "weekday").value;
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayNum = dayMap[weekdayStr] ?? -1;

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

      if (Array.isArray(hrs.closedDays) && hrs.closedDays.includes(dayNum)) {
        dom.liveStatusPill.classList.add("is-closed");
        dom.liveStatusText.textContent = t("statusClosedWed");
      } else if (decimalHour >= hrs.lunchStart && decimalHour < hrs.lunchEnd) {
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

    if (dom.menuSearch) dom.menuSearch.placeholder = t("searchPlaceholder");

    updateMelbourneStatus();
    renderSignatures();
    renderCategoryTabs();
    renderMenu();
    if (!dom.dishModal.hidden && state.activeDish) {
      renderModalContent();
    }
  }

  function renderSignatures() {
    const sigItems = DATA.items.filter((i) => i.featuredPhoto);
    dom.signaturesGrid.innerHTML = sigItems
      .map((item) => {
        const localized = item[state.lang];
        const priceInfo = getDisplayPrice(item);

        return `
          <article class="sig-card" data-open-dish="${escapeHtml(item.id)}" tabindex="0" role="button">
            <div class="sig-photo-wrap">
              <img src="${escapeHtml(item.featuredPhoto)}" alt="${escapeHtml(localized.name)}" loading="lazy" />
              <span class="sig-price-pill">${escapeHtml(priceInfo.main)}</span>
            </div>
            <div class="sig-body">
              <span class="sig-sub">${item.code ? `<span class="dish-code">${escapeHtml(item.code)}</span> ` : ""}${escapeHtml(item.subLabel)}</span>
              <h3 class="sig-name">${escapeHtml(localized.name)}</h3>
              <p class="sig-desc">${escapeHtml(localized.desc)}</p>
              <div class="sig-footer">
                <div class="badge-row">${buildBadgesHtml(item)}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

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

  function matchesFilters(item) {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.trait === "signature" && !item.signature) return false;
    if (state.trait === "spicy" && item.spicy <= 0) return false;
    if (state.trait === "veg" && !item.vegOption) return false;

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      const haystack = [
        item.code || "",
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

            return `
              <article class="dish-card" data-open-dish="${escapeHtml(item.id)}" tabindex="0" role="button">
                <div>
                  <div class="dish-head">
                    <div>
                      <span class="dish-sub">${item.code ? `<span class="dish-code">${escapeHtml(item.code)}</span> ` : ""}${escapeHtml(item.subLabel)}</span>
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
                </div>
              </article>
            `;
          })
          .join("");

        const noteText = cat.note && cat.note[state.lang];
        return `
          <div class="menu-category-block">
            <div class="menu-category-heading">
              <h3>${escapeHtml(cat[state.lang])}</h3>
              <span class="cat-count">${itemsInCat.length}</span>
            </div>
            ${noteText ? `<p class="cat-note">${escapeHtml(noteText)}</p>` : ""}
            <div class="menu-grid">${cardsHtml}</div>
          </div>
        `;
      })
      .join("");

    dom.menuSections.innerHTML = blocksHtml;
  }

  function openDishModal(dishId) {
    const item = DATA.items.find((i) => i.id === dishId);
    if (!item) return;

    state.activeDish = item;
    renderModalContent();
    dom.dishModal.hidden = false;
    document.body.style.overflow = "hidden";
    dom.modalCloseBtn.focus();
  }

  function closeDishModal() {
    dom.dishModal.hidden = true;
    state.activeDish = null;
    document.body.style.overflow = "";
  }

  function renderModalContent() {
    const item = state.activeDish;
    if (!item) return;
    const localized = item[state.lang];
    const priceInfo = getDisplayPrice(item);

    if (item.featuredPhoto) {
      dom.modalImg.src = item.featuredPhoto;
      dom.modalImg.alt = localized.name;
      dom.modalMedia.hidden = false;
    } else {
      dom.modalMedia.hidden = true;
    }

    dom.modalSub.textContent = (item.code ? `${item.code} · ` : "") + item.subLabel;
    dom.modalTitle.textContent = localized.name;
    dom.modalPrice.textContent = priceInfo.main;
    dom.modalBadges.innerHTML = buildBadgesHtml(item);
    dom.modalDesc.textContent = localized.desc;
    dom.modalAllergen.textContent = (item.allergens && item.allergens[state.lang]) || "";

    if (Array.isArray(item.sizes) && item.sizes.length) {
      dom.modalSizesGroup.hidden = false;
      const labelField = state.lang === "ko" ? "labelKo" : state.lang === "zh" ? "labelZh" : "labelEn";
      dom.modalSizesList.innerHTML = item.sizes
        .map(
          (sz) => `
            <div class="size-price-chip">
              <span>${escapeHtml(sz[labelField])}</span>
              <strong>${escapeHtml(formatAud(sz.price))}</strong>
            </div>
          `
        )
        .join("");
    } else {
      dom.modalSizesGroup.hidden = true;
      dom.modalSizesList.innerHTML = "";
    }
  }

  function bindEvents() {
    dom.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveStored("hgk-lang", state.lang);
        applyLanguage();
      });
    });

    dom.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      saveStored("hgk-theme", next);
    });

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

    dom.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".cat-tab");
      if (!tab) return;
      state.category = tab.dataset.category;
      renderCategoryTabs();
      renderMenu();
    });

    [dom.signaturesGrid, dom.menuSections].forEach((container) => {
      container.addEventListener("click", (e) => {
        const card = e.target.closest("[data-open-dish]");
        if (card) openDishModal(card.dataset.openDish);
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

    dom.modalCloseBtn.addEventListener("click", closeDishModal);
    dom.dishModal.addEventListener("click", (e) => {
      if (e.target === dom.dishModal) closeDishModal();
    });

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

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !dom.dishModal.hidden) {
        closeDishModal();
      }
    });
  }

  function init() {
    if (dom.year) dom.year.textContent = String(new Date().getFullYear());
    if (DATA.restaurant.delivery) {
      if (dom.btnUber && DATA.restaurant.delivery.uberEatsUrl) {
        dom.btnUber.href = DATA.restaurant.delivery.uberEatsUrl;
      }
      if (dom.btnDidi && DATA.restaurant.delivery.didiUrl) {
        dom.btnDidi.href = DATA.restaurant.delivery.didiUrl;
      }
    }
    bindEvents();
    applyLanguage();
    setInterval(updateMelbourneStatus, 60000);
  }

  init();
})();
