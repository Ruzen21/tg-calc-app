(function () {
  "use strict";

  // Настройка контакта Саши — впиши сюда свой @username без @ перед выкладкой
  var CONFIG = {
    telegramUsername: "", // например: "sasha_it_ekb"
    authorName: "Саша",
    city: "Екатеринбург"
  };

  var TYPES = {
    site: { name: "Сайт / Лендинг", base: 15000, days: 4 },
    bot: { name: "Telegram-бот", base: 12000, days: 3 },
    tma: { name: "Telegram Mini App", base: 22000, days: 5 },
    tool: { name: "Генератор КП / Мини-CRM", base: 25000, days: 6 }
  };

  var SCALES = {
    mvp: { label: "Пилот", mult: 0.72, daysDelta: -1, desc: "Быстрый старт и проверка гипотезы" },
    std: { label: "Стандарт", mult: 1.0, daysDelta: 0, desc: "Готовый продукт под ключ" },
    pro: { label: "Максимум", mult: 1.5, daysDelta: 2, desc: "Расширенная логика и доп. экраны" }
  };

  var ADDONS = {
    calc: { name: "Калькулятор цены / квиз", price: 5000, days: 1 },
    tglead: { name: "Заявки сразу в Telegram", price: 3000, days: 0 },
    crm: { name: "Интеграция с CRM / Таблицей", price: 6000, days: 1 },
    pay: { name: "Онлайн-оплата (ЮKassa / СБП)", price: 6000, days: 1 },
    host: { name: "Запуск на TimeWeb + домен", price: 3000, days: 0 },
    support: { name: "Поддержка 1 месяц после сдачи", price: 7000, days: 0, monthly: true }
  };

  var state = {
    tab: "calc",
    type: "site",
    scale: "std",
    addons: { calc: true, tglead: true, crm: false, pay: false, host: false, support: false },
    clientName: "",
    displayedPrice: 23000
  };

  var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function haptic(kind) {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (kind === "select") tg.HapticFeedback.selectionChanged();
      else if (kind === "success") tg.HapticFeedback.notificationOccurred("success");
      else tg.HapticFeedback.impactOccurred("light");
    } catch (e) {}
  }

  function initTelegram() {
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      if (tg.colorScheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch (e) {}
  }

  function formatRub(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
  }

  function roundTo500(n) {
    return Math.round(n / 500) * 500;
  }

  function computeQuote() {
    var t = TYPES[state.type];
    var s = SCALES[state.scale];
    var corePrice = roundTo500(t.base * s.mult);
    var coreDays = Math.max(2, t.days + s.daysDelta);

    var addonsPrice = 0;
    var addonsDays = 0;
    var selectedAddons = [];

    Object.keys(ADDONS).forEach(function (key) {
      if (state.addons[key]) {
        var item = ADDONS[key];
        addonsPrice += item.price;
        addonsDays += item.days;
        selectedAddons.push(item);
      }
    });

    var fullPrice = corePrice + addonsPrice;
    var fullDaysMin = coreDays + addonsDays;
    var fullDaysMax = fullDaysMin + 1;

    // Базовый вариант для сравнения в мини-КП (всегда ощутимо проще и дешевле)
    var basePrice = addonsPrice > 0 ? corePrice : roundTo500(corePrice * 0.75);
    var baseDaysMin = Math.max(2, coreDays - (addonsPrice > 0 ? 0 : 1));
    var baseDaysMax = baseDaysMin + 1;

    return {
      typeName: t.name,
      scaleLabel: s.label,
      corePrice: corePrice,
      basePrice: basePrice,
      baseDays: baseDaysMin + "–" + baseDaysMax + " дн.",
      fullPrice: fullPrice,
      fullDays: fullDaysMin + "–" + fullDaysMax + " дн.",
      selectedAddons: selectedAddons
    };
  }

  // Smooth rolling number for price
  var animRaf = null;
  function animatePrice(target) {
    var el = document.getElementById("dock-price");
    if (!el) return;
    var start = state.displayedPrice;
    if (start === target) {
      el.textContent = formatRub(target);
      return;
    }
    if (animRaf) cancelAnimationFrame(animRaf);
    var startTime = performance.now();
    var duration = 220;

    function tick(now) {
      var p = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = start + (target - start) * eased;
      el.textContent = formatRub(current);
      if (p < 1) {
        animRaf = requestAnimationFrame(tick);
      } else {
        state.displayedPrice = target;
        el.textContent = formatRub(target);
      }
    }
    animRaf = requestAnimationFrame(tick);
  }

  function renderSummary() {
    var q = computeQuote();
    animatePrice(q.fullPrice);
    var meta = document.getElementById("dock-meta");
    if (meta) {
      meta.textContent = q.fullDays + " · ИП · договор";
    }
    var scaleDesc = document.getElementById("scale-desc");
    if (scaleDesc) {
      scaleDesc.textContent = SCALES[state.scale].desc;
    }
  }

  // Tabs
  var tabsOrder = ["calc", "works", "process"];
  function switchTab(tabName) {
    state.tab = tabName;
    var idx = tabsOrder.indexOf(tabName);
    var thumb = document.getElementById("nav-thumb");
    if (thumb) {
      thumb.style.transform = "translateX(" + idx * 100 + "%)";
    }

    document.querySelectorAll(".segmented-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    tabsOrder.forEach(function (t) {
      var view = document.getElementById("view-" + t);
      if (view) view.hidden = t !== tabName;
    });

    var dock = document.getElementById("calc-dock");
    if (dock) {
      dock.classList.toggle("hidden-dock", tabName !== "calc");
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    haptic("select");
  }

  // Build plain-text KP for Telegram/WhatsApp
  function buildKpText(q) {
    var client = state.clientName.trim();
    var lines = [];
    lines.push(client ? "Расчёт проекта для: " + client : "Предварительный расчёт проекта");
    lines.push("Задача: " + q.typeName + " (" + q.scaleLabel + ")");
    lines.push("");
    lines.push("Вариант 1 — Базовый: " + formatRub(q.basePrice) + " (" + q.baseDays + ")");
    lines.push("• Основная часть без доп. модулей, быстрый запуск");
    lines.push("");
    lines.push("Вариант 2 — Полный: " + formatRub(q.fullPrice) + " (" + q.fullDays + ")");
    lines.push("• Основа (" + q.typeName + "): " + formatRub(q.corePrice));
    q.selectedAddons.forEach(function (a) {
      lines.push("• " + a.name + ": +" + formatRub(a.price) + (a.monthly ? "/мес" : ""));
    });
    lines.push("");
    lines.push("Условия: договор ИП (" + CONFIG.city + "), предоплата 50/50, первый рабочий экран за 24–48 часов, гарантия на ошибки 30 дней.");
    if (CONFIG.telegramUsername) {
      lines.push("Контакт: @" + CONFIG.telegramUsername);
    }
    return lines.join("\n");
  }

  // Toast
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  function copyText(text, successMsg) {
    function done() {
      haptic("success");
      showToast(successMsg || "Скопировано");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  // History persistence
  var HISTORY_KEY = "sasha_tma_calc_history_v1";
  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveToHistory(q) {
    var items = loadHistory();
    var entry = {
      id: Date.now(),
      client: state.clientName.trim() || q.typeName,
      subtitle: q.typeName + " · " + q.scaleLabel + " · " + q.fullDays,
      price: q.fullPrice,
      snapshot: {
        type: state.type,
        scale: state.scale,
        addons: Object.assign({}, state.addons),
        clientName: state.clientName
      }
    };
    items.unshift(entry);
    items = items.slice(0, 5);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    } catch (e) {}
    renderHistory();
  }

  function renderHistory() {
    var block = document.getElementById("history-block");
    var list = document.getElementById("history-list");
    if (!block || !list) return;
    var items = loadHistory();
    if (!items.length) {
      block.hidden = true;
      return;
    }
    block.hidden = false;
    list.innerHTML = "";
    items.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.innerHTML =
        '<div><div class="history-name"></div><div class="history-meta"></div></div>' +
        '<div class="history-price"></div>';
      btn.querySelector(".history-name").textContent = item.client;
      btn.querySelector(".history-meta").textContent = item.subtitle;
      btn.querySelector(".history-price").textContent = formatRub(item.price);
      btn.addEventListener("click", function () {
        applySnapshot(item.snapshot);
        openSheet(false);
      });
      list.appendChild(btn);
    });
  }

  function applySnapshot(snap) {
    state.type = snap.type;
    state.scale = snap.scale;
    state.addons = Object.assign({}, snap.addons);
    state.clientName = snap.clientName || "";
    syncControlsToState();
    renderSummary();
  }

  function syncControlsToState() {
    document.querySelectorAll(".type-card").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-type") === state.type);
    });
    document.querySelectorAll(".scale-pill").forEach(function (p) {
      p.classList.toggle("active", p.getAttribute("data-scale") === state.scale);
    });
    document.querySelectorAll("[data-addon]").forEach(function (cb) {
      var key = cb.getAttribute("data-addon");
      cb.checked = !!state.addons[key];
    });
    var input = document.getElementById("client-name");
    if (input) input.value = state.clientName;
  }

  // Bottom Sheet
  var sheet = document.getElementById("kp-sheet");
  var backdrop = document.getElementById("sheet-backdrop");

  function openSheet(shouldSave) {
    var q = computeQuote();
    if (shouldSave !== false) saveToHistory(q);

    var client = state.clientName.trim();
    document.getElementById("sheet-kicker").textContent = client
      ? "Расчёт для: " + client
      : "Предварительный расчёт";
    document.getElementById("sheet-title").textContent = q.typeName + " · " + q.scaleLabel;
    document.getElementById("pkg-base-price").textContent = formatRub(q.basePrice);
    document.getElementById("pkg-base-days").textContent = q.baseDays;
    document.getElementById("pkg-full-price").textContent = formatRub(q.fullPrice);
    document.getElementById("pkg-full-days").textContent = q.fullDays;

    var details = document.getElementById("kp-details");
    details.innerHTML = "";
    var baseRow = document.createElement("div");
    baseRow.className = "kp-row";
    baseRow.innerHTML = '<span>Основа (' + q.typeName + ')</span><span class="kp-row-val">' + formatRub(q.corePrice) + '</span>';
    details.appendChild(baseRow);

    q.selectedAddons.forEach(function (a) {
      var row = document.createElement("div");
      row.className = "kp-row";
      row.innerHTML = '<span>' + a.name + '</span><span class="kp-row-val">+' + formatRub(a.price) + (a.monthly ? "/мес" : "") + '</span>';
      details.appendChild(row);
    });

    backdrop.hidden = false;
    sheet.hidden = false;
    sheet.style.transform = "";
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
      sheet.classList.add("open");
    });
    haptic("impact");
  }

  function closeSheet() {
    backdrop.classList.remove("open");
    sheet.classList.remove("open");
    sheet.style.transform = "";
    setTimeout(function () {
      backdrop.hidden = true;
      sheet.hidden = true;
    }, 280);
  }

  // Swipe-to-dismiss sheet with velocity
  (function initSheetDrag() {
    var handle = document.getElementById("sheet-handle");
    if (!handle) return;
    var startY = 0;
    var currentY = 0;
    var startTime = 0;
    var dragging = false;

    handle.addEventListener("pointerdown", function (e) {
      dragging = true;
      startY = e.clientY;
      currentY = 0;
      startTime = Date.now();
      handle.setPointerCapture(e.pointerId);
      sheet.style.transition = "none";
    });

    handle.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dy = e.clientY - startY;
      if (dy < 0) {
        // Rubber-band resistance upward
        currentY = dy * 0.18;
      } else {
        currentY = dy;
      }
      sheet.style.transform = "translateY(" + currentY + "px)";
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      sheet.style.transition = "";
      var elapsed = Math.max(1, Date.now() - startTime);
      var velocity = currentY / elapsed;
      if (currentY > 90 || velocity > 0.35) {
        closeSheet();
      } else {
        sheet.style.transform = "";
      }
    }

    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
  })();

  // External links helper
  function openExternalUrl(url) {
    haptic("select");
    if (tg && typeof tg.openLink === "function") {
      tg.openLink(url);
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function openTelegramContact(prefillText) {
    haptic("select");
    if (CONFIG.telegramUsername) {
      var url = "https://t.me/" + CONFIG.telegramUsername;
      if (prefillText) url += "?text=" + encodeURIComponent(prefillText);
      if (tg && typeof tg.openTelegramLink === "function") {
        tg.openTelegramLink(url);
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } else {
      copyText(prefillText || "Привет, Саша! Хочу обсудить проект.", "Текст скопирован — вставьте в чат");
    }
  }

  // Event bindings
  document.querySelectorAll(".segmented-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll(".type-card").forEach(function (card) {
    card.addEventListener("click", function () {
      state.type = card.getAttribute("data-type");
      syncControlsToState();
      renderSummary();
      haptic("select");
    });
  });

  document.querySelectorAll(".scale-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      state.scale = pill.getAttribute("data-scale");
      syncControlsToState();
      renderSummary();
      haptic("select");
    });
  });

  document.querySelectorAll("[data-addon]").forEach(function (cb) {
    cb.addEventListener("change", function () {
      state.addons[cb.getAttribute("data-addon")] = cb.checked;
      renderSummary();
      haptic("select");
    });
  });

  document.getElementById("client-name").addEventListener("input", function (e) {
    state.clientName = e.target.value;
  });

  document.getElementById("open-sheet-btn").addEventListener("click", function () {
    openSheet(true);
  });

  document.getElementById("close-sheet-btn").addEventListener("click", closeSheet);
  backdrop.addEventListener("click", closeSheet);

  document.getElementById("copy-kp-btn").addEventListener("click", function () {
    var text = buildKpText(computeQuote());
    copyText(text, "Смета скопирована");
  });

  document.getElementById("share-tg-btn").addEventListener("click", function () {
    var text = buildKpText(computeQuote());
    var shareUrl = "https://t.me/share/url?url=" + encodeURIComponent(" ") + "&text=" + encodeURIComponent(text);
    haptic("success");
    if (tg && typeof tg.openTelegramLink === "function") {
      tg.openTelegramLink(shareUrl);
    } else {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  });

  document.getElementById("clear-history").addEventListener("click", function () {
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
    renderHistory();
    haptic("select");
  });

  document.querySelectorAll("[data-open-url]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openExternalUrl(btn.getAttribute("data-open-url"));
    });
  });

  document.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.type = btn.getAttribute("data-preset");
      syncControlsToState();
      renderSummary();
      switchTab("calc");
    });
  });

  document.getElementById("ask-kp-example").addEventListener("click", function () {
    openTelegramContact("Привет, Саша! Пришли, пожалуйста, пример дизайнерского PDF-КП для B2B.");
  });

  document.getElementById("contact-tg-btn").addEventListener("click", function () {
    openTelegramContact("Привет, Саша! Хочу обсудить сайт / бота на 10-минутном созвоне.");
  });

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    haptic("select");
  });

  // Boot
  initTelegram();
  syncControlsToState();
  renderSummary();
  renderHistory();

  // Support optional URL params (?tab=works|process, ?theme=dark, ?sheet=1)
  try {
    var params = new URLSearchParams(window.location.search);
    var pTheme = params.get("theme");
    if (pTheme === "dark" || pTheme === "light") {
      document.documentElement.setAttribute("data-theme", pTheme);
    }
    var pTab = params.get("tab");
    if (pTab && tabsOrder.indexOf(pTab) !== -1) {
      switchTab(pTab);
    }
    if (params.get("sheet") === "1") {
      openSheet(false);
    }
  } catch (e) {}
})();
