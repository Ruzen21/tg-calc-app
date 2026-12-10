(function () {
  "use strict";

  var CONFIG = {
    telegramUsername: "eastwave_shop",
    city: "Екатеринбург"
  };

  // Конкретный состав, цены и сроки для каждого типа и каждого масштаба (Пилот / Стандарт / Максимум)
  var CALC_TYPES = {
    landing: {
      name: "Одностраничный сайт",
      img: "./assets/card-site.jpg",
      scales: [
        {
          label: "Пилот",
          price: 5000,
          days: 2,
          short: "3–4 экрана · быстрый старт",
          includes: [
            "3–4 компактных блока (оффер, услуги/цены, контакты)",
            "Чистая адаптация под телефон и быстрая загрузка",
            "Кнопка связи в Telegram или WhatsApp"
          ]
        },
        {
          label: "Стандарт",
          price: 7000,
          days: 3,
          short: "6–8 блоков · готовый лендинг",
          includes: [
            "6–8 продающих блоков (оффер, услуги, цены, кейсы, отзывы, FAQ, форма)",
            "Адаптив под телефон и ПК, чистый код без конструкторов",
            "Базовая SEO-настройка заголовков и Яндекс Метрика"
          ]
        },
        {
          label: "Максимум",
          price: 11000,
          days: 5,
          short: "9–12 блоков · анимация и тексты",
          includes: [
            "9–12 детальных блоков с проработкой структуры и текстов",
            "Плавные анимации, интерактивные табы и слайдеры «до/после»",
            "Оптимизация скорости 95+ и полная аналитика целей"
          ]
        }
      ]
    },
    multi: {
      name: "Многостраничный сайт",
      img: "./assets/card-site.jpg",
      scales: [
        {
          label: "Пилот",
          price: 11000,
          days: 4,
          short: "3–4 страницы · основа компании",
          includes: [
            "3–4 страницы (главная, услуги, о компании, контакты)",
            "Единый аккуратный дизайн и удобное мобильное меню",
            "Форма обратной связи и базовая SEO-разметка"
          ]
        },
        {
          label: "Стандарт",
          price: 15000,
          days: 5,
          short: "6–7 страниц · под услуги и каталог",
          includes: [
            "6–7 страниц (главная, отдельные страницы услуг, цены, кейсы, о нас, контакты)",
            "Чистый быстрый код, адаптация под iPhone и Android",
            "Структура под SEO-продвижение и Яндекс Директ"
          ]
        },
        {
          label: "Максимум",
          price: 22000,
          days: 7,
          short: "9–12 страниц · уровень «Миллиметра»",
          includes: [
            "9–12 страниц (каталог услуг, карточки специалистов/товаров, кейсы, блог)",
            "Интерактивные элементы, 3D-блоки или фильтры каталога",
            "Полная техническая SEO-настройка и Яндекс Метрика"
          ]
        }
      ]
    },
    bot: {
      name: "Telegram-бот",
      img: "./assets/card-bot.jpg",
      scales: [
        {
          label: "Пилот",
          price: 6000,
          days: 2,
          short: "До 5 шагов · приём заявок",
          includes: [
            "Стартовое меню и до 5 шагов диалога с клиентом",
            "Сбор имени, телефона и сути задачи",
            "Мгновенная пересылка заявки вам в Telegram"
          ]
        },
        {
          label: "Стандарт",
          price: 9000,
          days: 3,
          short: "8–12 шагов · квиз или запись",
          includes: [
            "8–12 шагов с ветвлением логики, кнопками и ответами на частые вопросы",
            "Онлайн-запись на услугу или пошаговый опросник клиента",
            "Уведомления менеджеру и хранение заявок"
          ]
        },
        {
          label: "Максимум",
          price: 15000,
          days: 5,
          short: "Сложная логика · база и рассылки",
          includes: [
            "Неограниченные сценарии, база пользователей и статусы заказов",
            "Админ-команды для рассылок и выгрузки клиентов",
            "Гибкая интеграция с внешними сервисами или таблицами"
          ]
        }
      ]
    },
    tma: {
      name: "Telegram Mini App",
      img: "./assets/card-tma.jpg",
      scales: [
        {
          label: "Пилот",
          price: 10000,
          days: 3,
          short: "1–2 экрана внутри Telegram",
          includes: [
            "1–2 экрана (витрина услуг или простой расчёт стоимости)",
            "Нативный дизайн под Telegram (iOS / Android)",
            "Переход в личку с готовым текстом заявки"
          ]
        },
        {
          label: "Стандарт",
          price: 15000,
          days: 5,
          short: "3–4 экрана · как это приложение",
          includes: [
            "3–4 экрана (витрина, интерактивный калькулятор/каталог, карточки, условия)",
            "Шторки, плавные переходы, тактильный отклик на телефоне",
            "Сохранение истории и отправка готовой заявки в Telegram"
          ]
        },
        {
          label: "Максимум",
          price: 24000,
          days: 7,
          short: "5+ экранов · база и личный кабинет",
          includes: [
            "5+ экранов с полноценным каталогом, корзиной или мини-CRM",
            "Серверная база данных, профили клиентов и история заказов",
            "Уведомления через бота и панель управления"
          ]
        }
      ]
    },
    tool: {
      name: "Генератор КП / CRM",
      img: "./assets/card-kp.jpg",
      scales: [
        {
          label: "Пилот",
          price: 12000,
          days: 3,
          short: "Шаблон КП на 4–5 листов A4",
          includes: [
            "Дизайнерский шаблон коммерческого предложения A4 (4–5 листов)",
            "Простая форма ввода цифр клиента без возни в Word",
            "Экспорт чистого PDF для отправки заказчику"
          ]
        },
        {
          label: "Стандарт",
          price: 18000,
          days: 5,
          short: "Генератор КП на 7–10 листов A4",
          includes: [
            "Веб-генератор дизайнерских КП под ваш бренд (7–10 листов A4)",
            "Автоматический расчёт сметы, НДС, пакетов и таблиц",
            "Выгрузка готового PDF в 1 клик (как в кейсах на 700 тыс. ₽)"
          ]
        },
        {
          label: "Максимум",
          price: 28000,
          days: 8,
          short: "Генератор КП + мини-CRM команды",
          includes: [
            "Полный генератор КП + единая база клиентов и статусы сделок",
            "Несколько шаблонов под разные ниши/услуги компании",
            "Развёртывание на вашем сервере TimeWeb и обучение менеджеров"
          ]
        }
      ]
    }
  };

  var HERO_SLIDES = [
    {
      id: "landing",
      status: "Запуск до Нового года · ИП",
      title: "Одностраничный сайт",
      price: "от 7 000 ₽",
      desc: "6–8 блоков, адаптив под телефон и заявки в Telegram за 3–4 дня",
      img: "./assets/card-site.jpg"
    },
    {
      id: "multi",
      status: "6–12 страниц · Для компаний",
      title: "Многостраничный сайт",
      price: "от 15 000 ₽",
      desc: "Отдельные страницы услуг, каталог, цены и SEO (как «Миллиметр»)",
      img: "./assets/card-site.jpg"
    },
    {
      id: "tma",
      status: "Хит 2026 · Прямо в Telegram",
      title: "Боты и Mini Apps",
      price: "от 9 000 ₽",
      desc: "Витрина, калькулятор, запись и приём оплат внутри Telegram",
      img: "./assets/card-tma.jpg"
    }
  ];

  var SERVICES = [
    {
      id: "landing",
      calcType: "landing",
      tag: "Хит · 6–8 блоков",
      title: "Одностраничный сайт",
      short: "Продающий лендинг: от 3–4 экранов (Пилот) до 9–12 блоков (Максимум)",
      desc: "Быстрый одностраничный сайт без тяжёлых конструкторов: идеально открывается с телефона, заявки сразу приходят вам в Telegram.",
      format: "Лендинг на чистом коде + TimeWeb",
      price: 7000,
      term: "3–4 дня",
      img: "./assets/card-site.jpg"
    },
    {
      id: "multi",
      calcType: "multi",
      tag: "6–7 страниц",
      title: "Многостраничный сайт",
      short: "От 3–4 до 12 страниц: услуги, каталог, цены, кейсы и контакты",
      desc: "Полноценный сайт для клиник, строек, услуг и B2B (пример — 9-страничная стоматология «Миллиметр» во вкладке «Работы»).",
      format: "Многостраничный сайт (3–12 страниц)",
      price: 15000,
      term: "5–6 дней",
      img: "./assets/card-site.jpg"
    },
    {
      id: "bot",
      calcType: "bot",
      tag: "Заявки 24/7",
      title: "Telegram-бот",
      short: "Квиз, расчёт цены, онлайн-запись и передача заявок менеджеру",
      desc: "Бот консультирует клиентов даже ночью, собирает ответы на вопросы и мгновенно отправляет тёплый лид вам в чат.",
      format: "Telegram-бот + хостинг и уведомления",
      price: 9000,
      term: "3–4 дня",
      img: "./assets/card-bot.jpg"
    },
    {
      id: "tma",
      calcType: "tma",
      tag: "Как это приложение",
      title: "Telegram Mini App",
      short: "Каталог, калькулятор, запись или мини-CRM прямо внутри Telegram",
      desc: "Такое же интерактивное приложение, в котором вы сейчас находитесь: открывается за секунду без скачивания из App Store.",
      format: "WebApp внутри Telegram (iOS / Android)",
      price: 15000,
      term: "5–6 дней",
      img: "./assets/card-tma.jpg"
    },
    {
      id: "tool",
      calcType: "tool",
      tag: "B2B · Кейс 700к",
      title: "Генератор КП / CRM",
      short: "Автоматическая сборка дизайнерских PDF-КП A4 на 7–10 листов",
      desc: "Менеджер вводит цифры — через минуту получает презентабельное КП A4 вместо ручной возни в Word и Excel.",
      format: "Веб-инструмент на TimeWeb для команды",
      price: 18000,
      term: "5–6 дней",
      img: "./assets/card-kp.jpg"
    },
    {
      id: "pilot",
      calcType: "landing",
      tag: "Быстрый пилот",
      title: "Починка / Калькулятор",
      short: "Починю мобильную версию или встрою калькулятор на текущий сайт",
      desc: "Быстрый входной пилот за 1–2 дня: убираю ошибки на телефоне, из-за которых сливается реклама, или добавляю расчёт стоимости.",
      format: "Точечная доработка текущего сайта",
      price: 6000,
      term: "1–2 дня",
      img: "./assets/card-tma.jpg",
      customScales: [
        {
          label: "Пилот",
          price: 4000,
          days: 1,
          short: "Точечная починка за 1 день",
          includes: [
            "Исправление 1–2 сломанных блоков или кнопки записи на телефоне",
            "Проверка отправки формы заявки",
            "Срок выполнения — 1 день"
          ]
        },
        {
          label: "Стандарт",
          price: 6000,
          days: 2,
          short: "Адаптив или калькулятор на сайт",
          includes: [
            "Полная починка мобильной версии сайта + ускорение загрузки",
            "ИЛИ встраивание интерактивного калькулятора на текущий сайт",
            "Тестирование на iPhone и Android"
          ]
        },
        {
          label: "Максимум",
          price: 9000,
          days: 3,
          short: "Адаптив + калькулятор + заявки TG",
          includes: [
            "Пересборка мобильной версии всего сайта",
            "Интерактивный калькулятор сметы под ваши услуги",
            "Мгновенная отправка всех заявок прямо в Telegram"
          ]
        }
      ]
    }
  ];

  // Модули: с Лендинг Стандарт (7 000) + Калькулятор (2 000) + Заявки TG (1 000) = ровно 10 000 ₽!
  // С Многостраничный Стандарт (15 000) + Калькулятор (2 000) + Заявки TG (1 000) = ровно 18 000 ₽!
  var MODULES = [
    { key: "calc", name: "Калькулятор цены / квиз", sub: "Интерактивный расчёт стоимости (+1 день)", price: 2000, days: 1 },
    { key: "tglead", name: "Заявки сразу в Telegram", sub: "Мгновенное уведомление в ваш чат", price: 1000, days: 0 },
    { key: "crm", name: "Интеграция с CRM / Таблицей", sub: "Передача лидов без ручного переноса (+1 дн.)", price: 4000, days: 1 },
    { key: "pay", name: "Онлайн-оплата (ЮKassa / СБП)", sub: "Приём оплат внутри сайта или бота (+1 дн.)", price: 4000, days: 1 },
    { key: "host", name: "Запуск на TimeWeb + домен", sub: "Полная настройка хостинга под ключ", price: 2000, days: 0 },
    { key: "support", name: "Поддержка 1 месяц", sub: "Правки, обновление акций и присмотр", price: 5000, days: 0, monthly: true }
  ];

  var state = {
    nav: "shop",
    heroIdx: 0,
    calcType: "landing",
    scaleIdx: 1,
    modules: { calc: true, tglead: true, crm: false, pay: false, host: false, support: false },
    clientName: "",
    activeService: null,
    activeTariffIdx: 1,
    lastRenderedQuote: null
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
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor("#0C0D12");
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor("#0C0D12");
    } catch (e) {}
  }

  function formatRub(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
  }

  var toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function copyText(text, msg) {
    function ok() {
      haptic("success");
      showToast(msg || "Скопировано");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok).catch(fb);
    } else {
      fb();
    }
    function fb() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function openExternal(url) {
    haptic("select");
    if (tg && typeof tg.openLink === "function") tg.openLink(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  }

  function openDirectMessage(prefillText) {
    haptic("success");
    var url = "https://t.me/" + CONFIG.telegramUsername;
    if (prefillText) url += "?text=" + encodeURIComponent(prefillText);
    if (tg && typeof tg.openTelegramLink === "function") tg.openTelegramLink(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  }

  function getScalesForService(service) {
    return service.customScales ? service.customScales : CALC_TYPES[service.calcType].scales;
  }

  function renderScopeList(headId, listId, scaleObj) {
    var head = document.getElementById(headId);
    var list = document.getElementById(listId);
    if (head) head.textContent = "Что входит в «" + scaleObj.label + "» (" + scaleObj.short + "):";
    if (list) {
      list.innerHTML = "";
      scaleObj.includes.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        list.appendChild(li);
      });
    }
  }

  // ==================== HERO & SHOP ====================
  function renderHero(idx) {
    state.heroIdx = idx;
    var slide = HERO_SLIDES[idx];
    document.getElementById("hero-img").src = slide.img;
    document.getElementById("hero-status").textContent = slide.status;
    document.getElementById("hero-title").textContent = slide.title;
    document.getElementById("hero-price").textContent = slide.price;
    document.getElementById("hero-desc").textContent = slide.desc;

    document.querySelectorAll(".hero-tab").forEach(function (btn, i) {
      btn.classList.toggle("active", i === idx);
    });
  }

  function renderShopGrid() {
    var grid = document.getElementById("shop-grid");
    grid.innerHTML = "";
    SERVICES.forEach(function (item) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "prod-card";
      card.innerHTML =
        '<div class="prod-media">' +
          '<img class="prod-img" src="' + item.img + '" alt="">' +
          '<span class="prod-tag">' + item.tag + '</span>' +
        '</div>' +
        '<div class="prod-body">' +
          '<div class="prod-title">' + item.title + '</div>' +
          '<div class="prod-desc">' + item.short + '</div>' +
          '<div class="prod-foot">' +
            '<div><div class="prod-price">' + formatRub(item.price) + '</div><div class="prod-term">' + item.term + '</div></div>' +
            '<span class="plus-btn" aria-hidden="true">+</span>' +
          '</div>' +
        '</div>';
      card.addEventListener("click", function () { openServiceSheet(item); });
      grid.appendChild(card);
    });
  }

  // ==================== SERVICE DETAIL SHEET ====================
  var backdrop = document.getElementById("backdrop");
  var serviceSheet = document.getElementById("service-sheet");
  var kpSheet = document.getElementById("kp-sheet");

  function closeAllSheets() {
    backdrop.classList.remove("open");
    serviceSheet.classList.remove("open");
    kpSheet.classList.remove("open");
    setTimeout(function () {
      backdrop.hidden = true;
      serviceSheet.hidden = true;
      kpSheet.hidden = true;
    }, 260);
  }

  function getServiceQuote(service, tariffIdx) {
    var scales = getScalesForService(service);
    var sc = scales[tariffIdx];
    var baseSc = scales[Math.max(0, tariffIdx - 1)];
    var basePrice = tariffIdx > 0 ? baseSc.price : Math.round((sc.price * 0.8) / 500) * 500;
    var baseDays = tariffIdx > 0 ? baseSc.days : Math.max(1, sc.days - 1);
    return {
      typeName: service.title,
      scaleLabel: sc.label,
      scaleShort: sc.short,
      includes: sc.includes,
      corePrice: sc.price,
      basePrice: basePrice,
      baseDays: baseDays + "–" + (baseDays + 1) + " дн.",
      fullPrice: sc.price,
      fullDays: sc.days + "–" + (sc.days + 1) + " дн.",
      selected: []
    };
  }

  function renderServiceTariffs() {
    var s = state.activeService;
    if (!s) return;
    var scales = getScalesForService(s);
    var row = document.getElementById("sd-tariffs");
    row.innerHTML = "";
    scales.forEach(function (sc, idx) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "tariff-card" + (idx === state.activeTariffIdx ? " active" : "");
      card.innerHTML =
        '<div class="tf-name">' + sc.label + '</div>' +
        '<div class="tf-price">' + formatRub(sc.price) + '</div>' +
        '<div class="tf-days">' + sc.days + '–' + (sc.days + 1) + ' дн.</div>';
      card.addEventListener("click", function () {
        state.activeTariffIdx = idx;
        renderServiceTariffs();
        haptic("select");
      });
      row.appendChild(card);
    });

    var activeScale = scales[state.activeTariffIdx];
    renderScopeList("sd-scope-head", "sd-scope-list", activeScale);

    var q = getServiceQuote(s, state.activeTariffIdx);
    document.getElementById("sd-price").textContent = formatRub(q.fullPrice);
    document.getElementById("sd-days").textContent = "Срок: " + q.fullDays;
    document.getElementById("sd-get-kp").textContent = "Посмотреть смету · " + formatRub(q.fullPrice);
  }

  function openServiceSheet(service) {
    state.activeService = service;
    state.activeTariffIdx = 1;
    document.getElementById("sd-img").src = service.img;
    document.getElementById("sd-tag").textContent = service.tag;
    document.getElementById("sd-title").textContent = service.title;
    document.getElementById("sd-desc").textContent = service.desc;
    document.getElementById("sd-format").textContent = service.format;
    renderServiceTariffs();

    backdrop.hidden = false;
    serviceSheet.hidden = false;
    kpSheet.hidden = true;
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
      serviceSheet.classList.add("open");
    });
    haptic("impact");
  }

  // ==================== CALCULATOR ====================
  function computeCalcQuote() {
    var ct = CALC_TYPES[state.calcType];
    var sc = ct.scales[state.scaleIdx];
    var addPrice = 0;
    var addDays = 0;
    var selected = [];

    MODULES.forEach(function (m) {
      if (state.modules[m.key]) {
        addPrice += m.price;
        addDays += m.days;
        selected.push(m);
      }
    });

    var fullPrice = sc.price + addPrice;
    var fullDaysMin = sc.days + addDays;
    var basePrice = addPrice > 0 ? sc.price : ct.scales[Math.max(0, state.scaleIdx - 1)].price;
    var baseDaysMin = addPrice > 0 ? sc.days : Math.max(1, sc.days - 1);

    return {
      typeName: ct.name,
      scaleLabel: sc.label,
      scaleShort: sc.short,
      includes: sc.includes,
      corePrice: sc.price,
      basePrice: basePrice,
      baseDays: baseDaysMin + "–" + (baseDaysMin + 1) + " дн.",
      fullPrice: fullPrice,
      fullDays: fullDaysMin + "–" + (fullDaysMin + 1) + " дн.",
      selected: selected
    };
  }

  function renderCalculator() {
    var ct = CALC_TYPES[state.calcType];
    var sc = ct.scales[state.scaleIdx];
    var q = computeCalcQuote();

    document.getElementById("calc-hero-img").src = ct.img;
    document.getElementById("scale-title").textContent = sc.label;
    document.getElementById("scale-sub").textContent = sc.short;

    var slider = document.getElementById("scale-slider");
    slider.value = state.scaleIdx;
    var pct = state.scaleIdx * 50;
    slider.style.background = "linear-gradient(90deg, #FF7838 " + pct + "%, #1B1D27 " + pct + "%)";

    document.querySelectorAll(".ct-pill").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-type") === state.calcType);
    });
    document.querySelectorAll(".s-chip").forEach(function (b, idx) {
      b.classList.toggle("active", idx === state.scaleIdx);
      b.textContent = ct.scales[idx].label + " · " + formatRub(ct.scales[idx].price);
    });

    renderScopeList("calc-scope-head", "calc-scope-list", sc);

    var cnt = q.selected.length;
    document.getElementById("calc-summary-label").textContent = "Итого за " + q.typeName + " (" + cnt + " мод.)";
    document.getElementById("calc-price").textContent = formatRub(q.fullPrice);
    document.getElementById("calc-days").textContent = q.fullDays;
    document.getElementById("open-kp-btn").textContent = "Посмотреть смету · " + formatRub(q.fullPrice);
    document.getElementById("addons-count").textContent = "Модули в проекте (" + cnt + " из " + MODULES.length + ")";

    var list = document.getElementById("module-list");
    list.innerHTML = "";
    MODULES.forEach(function (m) {
      var on = !!state.modules[m.key];
      var row = document.createElement("button");
      row.type = "button";
      row.className = "mod-row" + (on ? " on" : "");
      row.innerHTML =
        '<span class="mod-check">' + (on ? "✓" : "") + '</span>' +
        '<div class="mod-info"><div class="mod-name">' + m.name + '</div><div class="mod-sub">' + m.sub + '</div></div>' +
        '<div class="mod-price">+' + formatRub(m.price) + (m.monthly ? "/м" : "") + '</div>';
      row.addEventListener("click", function () {
        state.modules[m.key] = !state.modules[m.key];
        renderCalculator();
        haptic("select");
      });
      list.appendChild(row);
    });
  }

  // ==================== KP SHEET & HISTORY ====================
  var HISTORY_KEY = "sasha_ny_tma_history_v4";
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveHistory(q) {
    var list = loadHistory();
    list.unshift({
      client: state.clientName.trim() || q.typeName,
      sub: q.typeName + " · " + q.scaleLabel + " · " + q.fullDays,
      price: q.fullPrice,
      snap: {
        calcType: state.calcType,
        scaleIdx: state.scaleIdx,
        modules: Object.assign({}, state.modules),
        clientName: state.clientName
      }
    });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 5))); } catch (e) {}
    renderHistory();
  }
  function renderHistory() {
    var panel = document.getElementById("history-panel");
    var box = document.getElementById("history-list");
    var list = loadHistory();
    if (!list.length) { panel.hidden = true; return; }
    panel.hidden = false;
    box.innerHTML = "";
    list.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hist-item";
      b.innerHTML = '<div><div class="hist-name"></div><div class="hist-sub"></div></div><div class="hist-price"></div>';
      b.querySelector(".hist-name").textContent = item.client;
      b.querySelector(".hist-sub").textContent = item.sub;
      b.querySelector(".hist-price").textContent = formatRub(item.price);
      b.addEventListener("click", function () {
        state.calcType = item.snap.calcType;
        state.scaleIdx = item.snap.scaleIdx;
        state.modules = Object.assign({}, item.snap.modules);
        state.clientName = item.snap.clientName || "";
        document.getElementById("client-name").value = state.clientName;
        renderCalculator();
        openKpSheet(computeCalcQuote(), false);
      });
      box.appendChild(b);
    });
  }

  function buildKpText(q) {
    var client = state.clientName.trim();
    var lines = [];
    lines.push(client ? "Расчёт проекта для: " + client : "Предварительный расчёт проекта");
    lines.push("Задача: " + q.typeName + " — " + q.scaleLabel + " (" + q.scaleShort + ")");
    lines.push("");
    lines.push("Что входит в основу:");
    q.includes.forEach(function (line) {
      lines.push("• " + line);
    });
    lines.push("");
    lines.push("Вариант 1 — Базовый: " + formatRub(q.basePrice) + " (" + q.baseDays + ")");
    lines.push("Вариант 2 — Полный: " + formatRub(q.fullPrice) + " (" + q.fullDays + ")");
    lines.push("• Основа (" + q.scaleLabel + "): " + formatRub(q.corePrice));
    q.selected.forEach(function (m) {
      lines.push("• " + m.name + ": +" + formatRub(m.price) + (m.monthly ? "/мес" : ""));
    });
    lines.push("");
    lines.push("Условия: договор ИП (" + CONFIG.city + "), оплата 50/50, первый рабочий экран за 24–48 часов, гарантия 30 дней.");
    lines.push("Контакт: @" + CONFIG.telegramUsername);
    return lines.join("\n");
  }

  function openKpSheet(q, shouldSave) {
    state.lastRenderedQuote = q;
    if (shouldSave) saveHistory(q);
    var client = state.clientName.trim();
    document.getElementById("kp-kicker").textContent = client ? "Расчёт для: " + client : "Предварительный расчёт";
    document.getElementById("kp-title").textContent = q.typeName + " · " + q.scaleLabel;
    document.getElementById("kp-base-price").textContent = formatRub(q.basePrice);
    document.getElementById("kp-base-days").textContent = q.baseDays;
    document.getElementById("kp-full-price").textContent = formatRub(q.fullPrice);
    document.getElementById("kp-full-days").textContent = q.fullDays;

    var br = document.getElementById("kp-breakdown");
    br.innerHTML =
      '<div class="kp-line"><span>Основа (' + q.scaleShort + ')</span><span class="kp-val">' + formatRub(q.corePrice) + '</span></div>';
    q.selected.forEach(function (m) {
      var d = document.createElement("div");
      d.className = "kp-line";
      d.innerHTML = '<span>' + m.name + '</span><span class="kp-val">+' + formatRub(m.price) + (m.monthly ? "/мес" : "") + '</span>';
      br.appendChild(d);
    });

    serviceSheet.classList.remove("open");
    serviceSheet.hidden = true;
    backdrop.hidden = false;
    kpSheet.hidden = false;
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
      kpSheet.classList.add("open");
    });
    haptic("impact");
  }

  // ==================== NAVIGATION ====================
  function switchNav(name) {
    state.nav = name;
    ["shop", "calc", "works"].forEach(function (n) {
      var v = document.getElementById("view-" + n);
      if (v) v.hidden = n !== name;
    });
    document.querySelectorAll(".bnav-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-nav") === name);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    haptic("select");
  }

  // ==================== SUBTLE SNOWFALL ====================
  function initSnow() {
    var canvas = document.getElementById("snow-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = canvas.getContext("2d");
    var w = 0, h = 0;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    var flakes = Array.from({ length: 22 }, function () {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 1.8,
        vy: 0.35 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.35,
        a: 0.2 + Math.random() * 0.45
      };
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      flakes.forEach(function (f) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
        if (f.x < 0) f.x = w;
        if (f.x > w) f.x = 0;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 240, 224, " + f.a + ")";
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ==================== BINDINGS ====================
  document.querySelectorAll(".bnav-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { switchNav(btn.getAttribute("data-nav")); });
  });

  document.querySelectorAll(".hero-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderHero(parseInt(btn.getAttribute("data-hero"), 10));
      haptic("select");
    });
  });

  document.getElementById("hero-cta").addEventListener("click", function () {
    var slide = HERO_SLIDES[state.heroIdx];
    var found = SERVICES.find(function (s) { return s.id === slide.id; }) || SERVICES[0];
    openServiceSheet(found);
  });

  document.querySelectorAll(".ct-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.calcType = btn.getAttribute("data-type");
      renderCalculator();
      haptic("select");
    });
  });

  document.getElementById("scale-slider").addEventListener("input", function (e) {
    state.scaleIdx = parseInt(e.target.value, 10);
    renderCalculator();
    haptic("select");
  });

  document.querySelectorAll(".s-chip").forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      state.scaleIdx = idx;
      renderCalculator();
      haptic("select");
    });
  });

  document.getElementById("client-name").addEventListener("input", function (e) {
    state.clientName = e.target.value;
  });

  document.getElementById("open-kp-btn").addEventListener("click", function () {
    openKpSheet(computeCalcQuote(), true);
  });

  document.getElementById("sd-to-calc").addEventListener("click", function () {
    if (state.activeService) {
      state.calcType = state.activeService.calcType;
      state.scaleIdx = state.activeTariffIdx;
      renderCalculator();
    }
    closeAllSheets();
    switchNav("calc");
  });

  document.getElementById("sd-get-kp").addEventListener("click", function () {
    if (state.activeService) {
      var q = getServiceQuote(state.activeService, state.activeTariffIdx);
      openKpSheet(q, false);
    }
  });

  document.querySelectorAll("[data-close-sheets]").forEach(function (b) {
    b.addEventListener("click", closeAllSheets);
  });
  backdrop.addEventListener("click", closeAllSheets);

  document.getElementById("kp-dm-btn").addEventListener("click", function () {
    var q = state.lastRenderedQuote || computeCalcQuote();
    openDirectMessage("Привет, Саша! Сделал расчёт в твоём Mini App:\n\n" + buildKpText(q));
  });

  document.getElementById("copy-kp-btn").addEventListener("click", function () {
    var q = state.lastRenderedQuote || computeCalcQuote();
    copyText(buildKpText(q), "Смета скопирована");
  });

  document.getElementById("share-tg-btn").addEventListener("click", function () {
    var q = state.lastRenderedQuote || computeCalcQuote();
    var txt = buildKpText(q);
    var url = "https://t.me/share/url?url=" + encodeURIComponent(" ") + "&text=" + encodeURIComponent(txt);
    haptic("success");
    if (tg && typeof tg.openTelegramLink === "function") tg.openTelegramLink(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("clear-history").addEventListener("click", function () {
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
    renderHistory();
  });

  document.querySelectorAll(".ws-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-sub");
      document.querySelectorAll(".ws-btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.getElementById("sub-portfolio").hidden = target !== "portfolio";
      document.getElementById("sub-process").hidden = target !== "process";
      haptic("select");
    });
  });

  document.querySelectorAll("[data-open-url]").forEach(function (btn) {
    btn.addEventListener("click", function () { openExternal(btn.getAttribute("data-open-url")); });
  });

  document.querySelectorAll("[data-go-calc]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.calcType = btn.getAttribute("data-go-calc");
      renderCalculator();
      switchNav("calc");
    });
  });

  document.getElementById("process-chat-btn").addEventListener("click", function () {
    openDirectMessage("Привет, Саша! Хочу обсудить задачу на 10-минутном созвоне.");
  });

  document.getElementById("ask-kp-btn").addEventListener("click", function () {
    openDirectMessage("Привет, Саша! Пришли, пожалуйста, пример дизайнерского PDF-КП.");
  });

  // Boot
  initTelegram();
  renderHero(0);
  renderShopGrid();
  renderCalculator();
  renderHistory();
  initSnow();

  // Optional URL params for visual check
  try {
    var p = new URLSearchParams(window.location.search);
    var pNav = p.get("nav");
    if (pNav === "shop" || pNav === "calc" || pNav === "works") switchNav(pNav);
    var pType = p.get("type");
    if (pType && CALC_TYPES[pType]) {
      state.calcType = pType;
      renderCalculator();
    }
    if (p.get("detail") === "multi") openServiceSheet(SERVICES[1]);
  } catch (e) {}
})();
