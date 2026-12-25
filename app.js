const PRODUCTS = [
  {
    id: "persil-5l",
    name: "Гель для стирки Persil Color, 5 л",
    shortName: "Persil Color 5 л",
    category: "laundry",
    categoryLabel: "Стирка",
    volume: "5 л",
    usage: "До 100 стирок",
    hit: true,
    retailPrice: 1290,
    optPrice: 1090,
    bulkPrice: 990,
    image: "assets/studio/persil-5l.webp?v=2",
    description:
      "Густой гель для цветного белья в экономичной 5-литровой канистре. Хорошо отстирывает уже при 30 °C, не оставляет белых разводов и сохраняет цвет ткани.",
    specs: [
      ["Объём", "5 литров (канистра с ручкой)"],
      ["Расход", "50 мл на стирку — до 100 стирок"],
      ["Для кого", "Семьи, прачечные, мини-гостиницы"],
      ["Наличие", "В наличии на складе в Москве"]
    ]
  },
  {
    id: "fairy-5l",
    name: "Средство для посуды Fairy Лимон, 5 л",
    shortName: "Fairy Лимон 5 л",
    category: "dishes",
    categoryLabel: "Посуда",
    volume: "5 л",
    usage: "Концентрат · на 6–8 мес.",
    hit: true,
    retailPrice: 1150,
    optPrice: 950,
    bulkPrice: 870,
    image: "assets/studio/fairy-5l.webp?v=2",
    description:
      "Классический густой концентрат с ароматом лимона. Отмывает жир даже в прохладной воде. Удобно переливать в обычный дозатор — одной канистры семье хватает больше чем на полгода.",
    specs: [
      ["Объём", "5 литров (заменяет 11 бутылок по 450 мл)"],
      ["Аромат", "Свежий лимон"],
      ["Для кого", "Дом, дача, кафе, столовые"],
      ["Наличие", "В наличии на складе в Москве"]
    ]
  },
  {
    id: "lenor-5l",
    name: "Кондиционер для белья Lenor Весна, 5 л",
    shortName: "Lenor Весна 5 л",
    category: "laundry",
    categoryLabel: "Стирка",
    volume: "5 л",
    usage: "До 140 стирок",
    hit: false,
    retailPrice: 890,
    optPrice: 740,
    bulkPrice: 670,
    image: "assets/studio/lenor-5l.webp?v=2",
    description:
      "Делает полотенца и постельное бельё мягкими, снимает статику и облегчает глажку. Лёгкий свежий аромат держится на вещах несколько дней.",
    specs: [
      ["Объём", "5 литров"],
      ["Расход", "35 мл на стирку — до 140 стирок"],
      ["Эффект", "Мягкость + антистатик"],
      ["Наличие", "В наличии на складе в Москве"]
    ]
  },
  {
    id: "azelit-5l",
    name: "Антижир Grass Azelit для кухни, 5 л",
    shortName: "Grass Azelit 5 л",
    category: "kitchen",
    categoryLabel: "Кухня и уборка",
    volume: "5 л",
    usage: "Проф. концентрат",
    hit: true,
    retailPrice: 990,
    optPrice: 820,
    bulkPrice: 750,
    image: "assets/studio/azelit-5l.webp?v=2",
    description:
      "Мощный обезжириватель против нагара, пригоревшего жира и копоти. Отмывает духовки, вытяжки, плиты, сковородки и гриль за пару минут. Главный хит среди клинеров и общепита.",
    specs: [
      ["Объём", "5 литров (заменяет 8 флаконов по 600 мл)"],
      ["Применение", "Плиты, духовки, вытяжки, мангалы"],
      ["Для кого", "Дом, клининг, рестораны и кафе"],
      ["Наличие", "В наличии на складе в Москве"]
    ]
  },
  {
    id: "milana-5l",
    name: "Жидкое крем-мыло Grass Milana, 5 л",
    shortName: "Grass Milana 5 л",
    category: "soap",
    categoryLabel: "Мыло и уход",
    volume: "5 л",
    usage: "Молоко и мёд · pH 5.5",
    hit: false,
    retailPrice: 590,
    optPrice: 470,
    bulkPrice: 420,
    image: "assets/studio/milana-5l.webp?v=2",
    description:
      "Мягкое перламутровое крем-мыло с ароматом молока и мёда. Не сушит руки при частом мытье, отлично подходит для домашних дозаторов, офисов и салонов красоты.",
    specs: [
      ["Объём", "5 литров"],
      ["Формула", "Нейтральный pH, без пересушивания"],
      ["Для кого", "Дом, офисы, салоны красоты, кафе"],
      ["Наличие", "В наличии на складе в Москве"]
    ]
  }
];

const FREE_DELIVERY_THRESHOLD = 3500;
const OPT_QTY_THRESHOLD = 5;

const state = {
  page: "home",
  category: "all",
  search: "",
  priceMode: "retail",
  cart: {
    "persil-5l": 1,
    "azelit-5l": 1
  }
};

function fmt(num) {
  return num.toLocaleString("ru-RU") + " ₽";
}

function getTotalQty() {
  return Object.values(state.cart).reduce((sum, q) => sum + q, 0);
}

function isCartOpt() {
  return getTotalQty() >= OPT_QTY_THRESHOLD;
}

function getEffectivePrice(product, forceMode = null) {
  const mode = forceMode || (isCartOpt() ? "opt" : "retail");
  return mode === "opt" ? product.optPrice : product.retailPrice;
}

function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

/* Navigation */
function setPage(page) {
  state.page = page;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById("page-" + page);
  if (target) target.classList.add("active");

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("active", el.dataset.nav === page);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-nav]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    setPage(el.dataset.nav);
  });
});

/* Catalog Render */
function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const q = state.search.trim().toLowerCase();

  const list = PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.category === state.category;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--muted);">Ничего не нашлось. Попробуйте другой запрос.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      const showOpt = state.priceMode === "opt";
      const mainPrice = showOpt ? p.optPrice : p.retailPrice;

      const actionHtml =
        qty > 0
          ? `<div class="qty-control">
               <button type="button" data-dec="${p.id}" aria-label="Уменьшить">−</button>
               <span>${qty} шт</span>
               <button type="button" data-inc="${p.id}" aria-label="Увеличить">+</button>
             </div>`
          : `<button type="button" class="card-add-btn" data-add="${p.id}">В корзину</button>`;

      return `
        <article class="product-card">
          <div class="product-img-wrap" data-open-product="${p.id}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="vol-badge">${p.volume}</span>
            ${p.hit ? `<span class="hit-badge">Хит</span>` : ""}
          </div>
          <div class="product-body">
            <div class="product-cat">${p.categoryLabel}</div>
            <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
            <div class="product-meta">${p.usage}</div>
            <div class="product-prices">
              <div class="price-main ${showOpt ? "is-opt" : ""}">
                <span>${fmt(mainPrice)}</span>
                ${showOpt ? `<span class="price-old">${fmt(p.retailPrice)}</span>` : ""}
              </div>
              <div class="price-sub">
                ${showOpt ? "Оптовая цена (от 5 шт)" : `Опт от 5 шт: ${fmt(p.optPrice)}`}
              </div>
            </div>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

/* Cart Logic */
function updateQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  renderCatalog();
  renderCart();
}

function renderCart() {
  const totalQty = getTotalQty();
  const optActive = isCartOpt();

  let retailSum = 0;
  let actualSum = 0;

  const items = Object.entries(state.cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return null;
      const price = optActive ? product.optPrice : product.retailPrice;
      retailSum += product.retailPrice * qty;
      actualSum += price * qty;
      return { product, qty, price };
    })
    .filter(Boolean);

  // Header & mobile badges
  document.getElementById("headerCartCount").textContent = totalQty;
  document.getElementById("mobileCartCount").textContent = totalQty;
  document.getElementById("headerCartSum").textContent = totalQty ? fmt(actualSum) : "Корзина";

  // Drawer status
  const statusEl = document.getElementById("cartModeStatus");
  if (optActive) {
    statusEl.textContent = "Применены оптовые цены (в корзине 5+ канистр)";
    statusEl.style.color = "var(--green)";
  } else {
    const leftForOpt = OPT_QTY_THRESHOLD - totalQty;
    statusEl.textContent = `Розничные цены · добавьте ещё ${leftForOpt} шт для опта (−15–20%)`;
    statusEl.style.color = "var(--muted)";
  }

  // Delivery progress
  const progressEl = document.getElementById("deliveryProgress");
  const pct = Math.min(100, Math.round((actualSum / FREE_DELIVERY_THRESHOLD) * 100));
  if (actualSum >= FREE_DELIVERY_THRESHOLD) {
    progressEl.innerHTML = `
      <div><strong style="color:var(--green)">Бесплатная доставка по Москве активирована!</strong></div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:100%"></div></div>
    `;
  } else {
    const left = FREE_DELIVERY_THRESHOLD - actualSum;
    progressEl.innerHTML = `
      <div>До бесплатной доставки по Москве осталось <strong>${fmt(left)}</strong></div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
    `;
  }

  // Items
  const itemsEl = document.getElementById("cartItems");
  const footerEl = document.getElementById("cartFooter");

  if (!items.length) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <p><strong>Корзина пуста</strong></p>
        <p>Добавьте канистры из каталога — при заказе от 5 штук цены автоматически станут оптовыми.</p>
      </div>
    `;
    footerEl.style.display = "none";
    return;
  }

  footerEl.style.display = "block";
  itemsEl.innerHTML = items
    .map(
      ({ product, qty, price }) => `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.shortName}" />
        <div>
          <div class="cart-item-title">${product.name}</div>
          <div class="cart-item-price">${fmt(price)} × ${qty} = <strong>${fmt(price * qty)}</strong></div>
        </div>
        <div class="cart-item-qty">
          <button type="button" data-dec="${product.id}">−</button>
          <span>${qty}</span>
          <button type="button" data-inc="${product.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");

  const saving = retailSum - actualSum;
  const deliveryCost = actualSum >= FREE_DELIVERY_THRESHOLD ? 0 : 390;

  document.getElementById("cartSummary").innerHTML = `
    <div class="summary-row"><span>Товары (${totalQty} шт)</span><span>${fmt(actualSum)}</span></div>
    ${saving > 0 ? `<div class="summary-row saving"><span>Выгода по опту</span><span>−${fmt(saving)}</span></div>` : ""}
    <div class="summary-row"><span>Доставка по Москве</span><span>${deliveryCost === 0 ? "Бесплатно" : fmt(deliveryCost)}</span></div>
    <div class="summary-row total"><span>Итого к оплате</span><span>${fmt(actualSum + deliveryCost)}</span></div>
  `;
}

/* Product Modal */
function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const qty = state.cart[p.id] || 0;
  const body = document.getElementById("productModalBody");

  body.innerHTML = `
    <div class="pm-layout">
      <div class="pm-img">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="pm-info">
        <span class="hero-pill" style="margin-bottom:6px">${p.categoryLabel} · ${p.volume}</span>
        <h2>${p.name}</h2>
        <p class="pm-desc">${p.description}</p>
        <div class="pm-price-table">
          <div class="pm-tier">
            <strong>${fmt(p.retailPrice)}</strong>
            <small>1–4 шт</small>
          </div>
          <div class="pm-tier highlight">
            <strong>${fmt(p.optPrice)}</strong>
            <small>от 5 шт</small>
          </div>
          <div class="pm-tier highlight">
            <strong>${fmt(p.bulkPrice)}</strong>
            <small>от 20 шт</small>
          </div>
        </div>
        <div class="pm-specs">
          ${p.specs.map(([k, v]) => `<div class="pm-spec-row"><span>${k}</span><strong>${v}</strong></div>`).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-block" id="modalAddBtn" data-id="${p.id}">
          ${qty > 0 ? `В корзине (${qty} шт) — добавить ещё` : `Добавить в корзину за ${fmt(p.retailPrice)}`}
        </button>
      </div>
    </div>
  `;

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    updateQty(p.id, 1);
    showToast(`${p.shortName} добавлен в корзину`);
    openProductModal(p.id);
  });

  document.getElementById("productModal").classList.add("open");
}

/* Event Delegation */
document.addEventListener("click", (e) => {
  const addId = e.target.closest("[data-add]")?.dataset.add;
  if (addId) {
    updateQty(addId, 1);
    const p = PRODUCTS.find((x) => x.id === addId);
    showToast(`${p.shortName} добавлен в корзину`);
    return;
  }

  const incId = e.target.closest("[data-inc]")?.dataset.inc;
  if (incId) {
    updateQty(incId, 1);
    return;
  }

  const decId = e.target.closest("[data-dec]")?.dataset.dec;
  if (decId) {
    updateQty(decId, -1);
    return;
  }

  const openId = e.target.closest("[data-open-product]")?.dataset.openProduct;
  if (openId) {
    openProductModal(openId);
    return;
  }
});

/* Filters & Price Mode */
document.querySelectorAll("#categoryChips .chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#categoryChips .chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.cat;
    renderCatalog();
  });
});

document.querySelectorAll("[data-price-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-price-mode]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.priceMode = btn.dataset.priceMode;
    renderCatalog();
  });
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCatalog();
});

/* Drawer & Modals */
function openCart() {
  renderCart();
  document.getElementById("cartDrawer").classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("mobileCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
document.getElementById("cartDrawer").addEventListener("click", (e) => {
  if (e.target.id === "cartDrawer") closeCart();
});

document.getElementById("closeProductModal").addEventListener("click", () => {
  document.getElementById("productModal").classList.remove("open");
});
document.getElementById("productModal").addEventListener("click", (e) => {
  if (e.target.id === "productModal") e.target.classList.remove("open");
});

function openConfirmModal(title, sub, previewText) {
  document.getElementById("confirmTitle").textContent = title;
  document.getElementById("confirmSub").textContent = sub;
  document.getElementById("tgPreviewText").textContent = previewText;
  document.getElementById("orderConfirmModal").classList.add("open");
}

function closeConfirmModal() {
  document.getElementById("orderConfirmModal").classList.remove("open");
}

document.getElementById("closeConfirmModal").addEventListener("click", closeConfirmModal);
document.getElementById("doneOrderBtn").addEventListener("click", closeConfirmModal);
document.getElementById("orderConfirmModal").addEventListener("click", (e) => {
  if (e.target.id === "orderConfirmModal") closeConfirmModal();
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  const txt = document.getElementById("tgPreviewText").textContent;
  try {
    await navigator.clipboard.writeText(txt);
    showToast("Текст заявки скопирован");
  } catch {
    showToast("Выделите текст для копирования");
  }
});

/* Checkout Submit */
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const delivery = document.getElementById("custDelivery").value;
  const address = document.getElementById("custAddress").value.trim() || "уточнить при звонке";

  const optActive = isCartOpt();
  let sum = 0;
  const lines = Object.entries(state.cart)
    .map(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return "";
      const price = optActive ? p.optPrice : p.retailPrice;
      sum += price * qty;
      return `• ${p.shortName} × ${qty} шт = ${fmt(price * qty)}`;
    })
    .filter(Boolean);

  const orderNo = Math.floor(1000 + Math.random() * 9000);
  const text = [
    `Новый заказ с сайта #${orderNo}`,
    `Тариф: ${optActive ? "ОПТ (от 5 шт)" : "Розница"}`,
    ``,
    ...lines,
    ``,
    `Итого за товар: ${fmt(sum)}`,
    `Получение: ${delivery}`,
    `Адрес/комм.: ${address}`,
    `Клиент: ${name}, ${phone}`,
    `Источник: Сайт (прозрачный учёт в таблице)`
  ].join("\n");

  closeCart();
  openConfirmModal(
    `Заказ #${orderNo} готов к отправке`,
    "На боевом сайте заявка мгновенно улетает в вашу общую Telegram-группу с Алексеем и автоматически пишется в Google Таблицу:",
    text
  );
});

/* B2B Form Submit */
document.getElementById("optForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("optName").value.trim();
  const phone = document.getElementById("optPhone").value.trim();
  const vol = document.getElementById("optVolume").value;

  const text = [
    `Запрос оптового прайса (B2B)`,
    `Контакт: ${name}`,
    `Связь: ${phone}`,
    `Объём: ${vol}`,
    `Источник: Раздел «Мелкий опт» на сайте`
  ].join("\n");

  openConfirmModal(
    "Запрос прайса сформирован",
    "Эта заявка от B2B-клиента сразу приходит в Telegram менеджеру:",
    text
  );
});

document.getElementById("tgChannelBtn").addEventListener("click", () => {
  showToast("Здесь будет ссылка на Telegram-канал склада");
});

/* Init */
renderCatalog();
renderCart();
