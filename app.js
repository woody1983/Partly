const icons = {
  box: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="m3 8 9 5 9-5v8l-9 5-9-5V8Z"/><path d="M12 13v8"/></svg>',
  grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 4 4L19 6"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  clock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  send: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  warehouse: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/></svg>',
  chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/></svg>',
};

const seedProducts = [
  {
    sku: "FRN-123",
    name: "三门木质衣柜 · 胡桃木色",
    parts: [
      ["Part 1", "左侧侧板"],
      ["Part 2", "右侧侧板"],
      ["Part 3", "顶板"],
      ["Part 4", "底板"],
      ["Part 5", "中间隔板"],
      ["Part 6", "左门板"],
      ["Part 7", "中门板"],
      ["Part 8", "右门板"],
      ["Part 9", "背板 A"],
      ["Part 10", "背板 B"],
      ["Part 11", "挂衣杆"],
      ["Part 12", "层板"],
      ["Part 13", "螺丝配件包"],
    ],
  },
  {
    sku: "SOF-208",
    name: "云朵三人位布艺沙发 · 米白",
    parts: [
      ["Part 1", "左扶手"],
      ["Part 2", "右扶手"],
      ["Part 3", "坐垫 A"],
      ["Part 4", "坐垫 B"],
      ["Part 5", "靠背垫 A"],
      ["Part 6", "靠背垫 B"],
      ["Part 7", "沙发脚套装"],
      ["Part 8", "连接五金包"],
    ],
  },
  {
    sku: "TBL-086",
    name: "北欧白蜡木餐桌 · 原木色",
    parts: [
      ["Part 1", "桌面"],
      ["Part 2", "桌腿 A"],
      ["Part 3", "桌腿 B"],
      ["Part 4", "桌腿 C"],
      ["Part 5", "桌腿 D"],
      ["Part 6", "横梁"],
      ["Part 7", "安装五金包"],
    ],
  },
];

const seedInventory = [
  {
    id: "INV-20260620-001",
    sku: "FRN-123",
    location: "A-1-01",
    createdAt: "2026-06-20 16:40",
    shipped: ["Part 1", "Part 6"],
  },
  {
    id: "INV-20260618-012",
    sku: "SOF-208",
    location: "B-2-08",
    createdAt: "2026-06-18 09:12",
    shipped: ["Part 2", "Part 7", "Part 8"],
  },
  {
    id: "INV-20260615-007",
    sku: "TBL-086",
    location: "C-1-03",
    createdAt: "2026-06-15 14:26",
    shipped: ["Part 1", "Part 5"],
  },
  {
    id: "INV-20260612-003",
    sku: "FRN-123",
    location: "A-1-04",
    createdAt: "2026-06-12 11:03",
    shipped: ["Part 2", "Part 3", "Part 4", "Part 8", "Part 9", "Part 10", "Part 11"],
  },
];

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

const state = {
  page: "dashboard",
  products: load("partly_products", seedProducts),
  inventory: load("partly_inventory", seedInventory),
  query: "",
  location: "全部库位",
  status: "有库存",
  modal: null,
  selectedId: null,
};

const app = document.querySelector("#app");

const save = () => {
  try {
    localStorage.setItem("partly_products", JSON.stringify(state.products));
    localStorage.setItem("partly_inventory", JSON.stringify(state.inventory));
    return true;
  } catch (error) {
    console.error("保存本地数据失败", error);
    return false;
  }
};

const productFor = (sku) => state.products.find((product) => product.sku === sku);
const shipmentFor = (item, partCode) =>
  item.shipped.find((shipment) =>
    typeof shipment === "string"
      ? shipment === partCode
      : shipment.partCode === partCode,
  );
const isShipped = (item, partCode) => Boolean(shipmentFor(item, partCode));
const shipmentOrderId = (shipment) =>
  typeof shipment === "string" ? "未记录" : shipment.orderId;
const availableCount = (item) => {
  const product = productFor(item.sku);
  return product ? product.parts.length - item.shipped.length : 0;
};

const activeInventory = () =>
  state.inventory.filter((item) => {
    const available = availableCount(item);
    const product = productFor(item.sku);
    const shipmentText = item.shipped
      .map((shipment) =>
        typeof shipment === "string"
          ? shipment
          : `${shipment.partCode} ${shipment.orderId}`,
      )
      .join(" ");
    const haystack = `${item.id} ${item.sku} ${item.location} ${product?.name || ""} ${shipmentText} ${
      product?.parts.map((p) => p.join(" ")).join(" ") || ""
    }`.toLowerCase();
    const matchQuery = haystack.includes(state.query.toLowerCase().trim());
    const matchLocation =
      state.location === "全部库位" || item.location.startsWith(state.location);
    const matchStatus =
      state.status === "全部状态" ||
      (state.status === "有库存" && available > 0) ||
      (state.status === "低库存" && available > 0 && available <= 3) ||
      (state.status === "已清空" && available === 0);
    return matchQuery && matchLocation && matchStatus;
  });

const formatDate = (value) => {
  const date = new Date(value.replace(" ", "T"));
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
  }).format(date);
};

const nav = () => `
  <header class="topbar">
    <div class="topbar-inner">
      <button class="brand" data-page="dashboard" aria-label="返回总览">
        <span class="brand-mark">${icons.box}</span>
        <span>Partly</span>
      </button>
      <nav class="nav-tabs" aria-label="主导航">
        <button class="nav-tab ${state.page === "dashboard" ? "active" : ""}" data-page="dashboard">${icons.grid} 工作台</button>
        <button class="nav-tab ${state.page === "inventory" ? "active" : ""}" data-page="inventory">${icons.layers} 拆包库存</button>
        <button class="nav-tab ${state.page === "products" ? "active" : ""}" data-page="products">${icons.box} 产品原型</button>
      </nav>
      <div class="top-actions">
        <button class="warehouse-pill">${icons.warehouse} Corona, CA 92881</button>
        <button class="avatar-button" aria-label="用户菜单">JX</button>
      </div>
    </div>
  </header>
`;

const mobileNav = () => `
  <nav class="mobile-nav" aria-label="移动端导航">
    <button class="${state.page === "dashboard" ? "active" : ""}" data-page="dashboard">${icons.grid}<span>工作台</span></button>
    <button class="${state.page === "inventory" ? "active" : ""}" data-page="inventory">${icons.layers}<span>拆包库存</span></button>
    <button class="${state.page === "products" ? "active" : ""}" data-page="products">${icons.box}<span>产品原型</span></button>
  </nav>
`;

const inventoryCard = (item, index) => {
  const product = productFor(item.sku);
  if (!product) return "";
  const available = availableCount(item);
  const ratio = Math.round((available / product.parts.length) * 100);
  const tones = ["", "blue", "green"];
  return `
    <article class="inventory-card" data-detail="${item.id}" tabindex="0">
      <div class="card-visual ${tones[index % tones.length]}">
        <span class="location-badge">${icons.pin} ${item.location}</span>
        <div class="visual-part-count">
          <strong>${available}</strong>
          <span>个配件可用</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${item.sku}</h3>
          <span class="status-badge ${available <= 3 ? "low" : ""}">${available <= 3 ? "库存偏低" : "可拣货"}</span>
        </div>
        <div class="card-meta">
          <span>${product.name}</span>
          <span>${formatDate(item.createdAt)}</span>
        </div>
        <div class="progress-track"><div class="progress-bar" style="width:${ratio}%"></div></div>
        <div class="progress-caption"><span>剩余 ${available}/${product.parts.length}</span><span>${ratio}%</span></div>
      </div>
    </article>
  `;
};

const searchSurface = () => `
  <div class="search-surface">
    <label class="search-field">
      ${icons.search}
      <input id="main-search" value="${escapeHtml(state.query)}" placeholder="搜索配件、SKU 或库位..." aria-label="搜索库存" />
    </label>
    <div class="search-filter">
      <label for="location-filter">库区</label>
      <select id="location-filter">
        ${["全部库位", "A-", "B-", "C-"].map((v) => `<option ${state.location === v ? "selected" : ""}>${v}</option>`).join("")}
      </select>
    </div>
    <div class="search-filter">
      <label for="status-filter">状态</label>
      <select id="status-filter">
        ${["有库存", "低库存", "已清空", "全部状态"].map((v) => `<option ${state.status === v ? "selected" : ""}>${v}</option>`).join("")}
      </select>
    </div>
    <button class="search-orb" aria-label="搜索">${icons.search}</button>
  </div>
`;

const dashboard = () => {
  const active = state.inventory.filter((item) => availableCount(item) > 0);
  const totalParts = active.reduce((sum, item) => sum + availableCount(item), 0);
  const shipped = state.inventory.reduce((sum, item) => sum + item.shipped.length, 0);
  const locations = new Set(active.map((item) => item.location)).size;
  const filtered = activeInventory().filter((item) => availableCount(item) > 0);
  return `
    <main class="page">
      <section class="hero">
        <div class="eyebrow">${icons.warehouse} Corona, CA 92881 · 今日运营</div>
        <div class="hero-actions">
          <button class="button button-secondary" data-modal="product">${icons.plus} 新建产品原型</button>
          <button class="button button-primary" data-modal="split">${icons.box} 录入拆包</button>
        </div>
      </section>
      ${searchSurface()}
      <section class="stats-grid">
        <article class="stat-card">
          <div class="stat-head"><span>拆包实体</span><span class="stat-icon accent">${icons.layers}</span></div>
          <div class="stat-value">${active.length}</div>
          <div class="stat-note"><strong>当前活跃</strong> · ${state.inventory.length - active.length} 个已清空</div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>可用配件</span><span class="stat-icon">${icons.box}</span></div>
          <div class="stat-value">${totalParts}</div>
          <div class="stat-note">分布在 ${locations} 个库位</div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>已复用寄出</span><span class="stat-icon">${icons.send}</span></div>
          <div class="stat-value">${shipped}</div>
          <div class="stat-note"><strong>节省 ${shipped} 次</strong> 新品拆包</div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>产品原型</span><span class="stat-icon">${icons.grid}</span></div>
          <div class="stat-value">${state.products.length}</div>
          <div class="stat-note">共定义 ${state.products.reduce((s, p) => s + p.parts.length, 0)} 种标准配件</div>
        </article>
      </section>
      <section>
        <div class="section-head">
          <div><h2>可拣货的拆包库存</h2><p class="section-subtitle">点击卡片查看配件全景并执行寄出</p></div>
          <button class="button button-ghost button-small" data-page="inventory">查看全部 ${icons.chevron}</button>
        </div>
        ${
          filtered.length
            ? `<div class="inventory-grid">${filtered.slice(0, 6).map(inventoryCard).join("")}</div>`
            : emptyState("没有匹配的拆包库存", "尝试更换搜索关键词或筛选条件。")
        }
      </section>
    </main>
  `;
};

const inventoryPage = () => {
  const items = activeInventory();
  return `
    <main class="page">
      <div class="page-heading">
        <div><h1>拆包库存</h1><p>追踪每个拆包实体的库位和实时配件状态。</p></div>
        <button class="button button-primary" data-modal="split">${icons.plus} 录入拆包</button>
      </div>
      ${searchSurface()}
      <div class="list-shell">
        ${
          items.length
            ? `<table class="table">
              <thead><tr><th>库存实体</th><th>库位</th><th>商品</th><th>剩余配件</th><th>入库时间</th><th>状态</th></tr></thead>
              <tbody>
                ${items
                  .map((item) => {
                    const product = productFor(item.sku);
                    const available = availableCount(item);
                    return `<tr data-detail="${item.id}">
                      <td><div class="table-primary">${item.id}</div><div class="table-secondary">${item.sku}</div></td>
                      <td><span class="location-cell">${icons.pin} ${item.location}</span></td>
                      <td><div class="table-primary">${product?.name || "未知产品"}</div></td>
                      <td><strong>${available}</strong> / ${product?.parts.length || 0}</td>
                      <td>${item.createdAt}</td>
                      <td><span class="status-badge ${available <= 3 ? "low" : ""}">${available === 0 ? "已清空" : available <= 3 ? "库存偏低" : "可拣货"}</span></td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>`
            : emptyState("没有匹配的库存记录", "请清除筛选条件后重试。")
        }
      </div>
    </main>
  `;
};

const productsPage = () => `
  <main class="page">
    <div class="page-heading">
      <div><h1>产品原型</h1><p>定义家具 SKU 与标准零部件清单。</p></div>
      <button class="button button-primary" data-modal="product">${icons.plus} 新建产品原型</button>
    </div>
    <div class="list-shell">
      <div class="list-toolbar">
        <label class="compact-search">${icons.search}<input id="product-search" placeholder="搜索 SKU 或产品名称..." /></label>
        <span class="section-subtitle">共 ${state.products.length} 个产品原型</span>
      </div>
      <table class="table product-table">
        <thead><tr><th>SKU</th><th>产品描述</th><th>标准配件</th><th>配件预览</th></tr></thead>
        <tbody>
          ${state.products
            .map(
              (product) => `<tr data-product="${product.sku}">
                <td><div class="table-primary">${product.sku}</div></td>
                <td><div class="table-primary">${product.name}</div></td>
                <td><strong>${product.parts.length}</strong> 个</td>
                <td><div class="part-chip-row">${product.parts
                  .slice(0, 4)
                  .map((part) => `<span class="part-chip">${part[0]}</span>`)
                  .join("")}${product.parts.length > 4 ? `<span class="part-chip">+${product.parts.length - 4}</span>` : ""}</div></td>
              </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  </main>
`;

const emptyState = (title, copy) => `
  <div class="empty-state">
    <div class="empty-icon">${icons.search}</div>
    <h3>${title}</h3><p>${copy}</p>
  </div>
`;

const detailModal = () => {
  const item = state.inventory.find((record) => record.id === state.selectedId);
  if (!item) return "";
  const product = productFor(item.sku);
  if (!product) return "";
  const available = availableCount(item);
  return `
    <div class="modal-backdrop" data-close-modal>
      <section class="modal modal-wide" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <header class="modal-header">
          <h2 id="detail-title">拆包库存详情</h2>
          <button class="icon-button" data-close aria-label="关闭">${icons.close}</button>
        </header>
        <div class="modal-body">
          <div class="detail-hero">
            <div>
              <div class="detail-id">${item.id}</div>
              <h3 class="detail-title">${item.sku} · ${product.name}</h3>
              <div class="detail-meta"><span>${icons.clock} 入库于 ${item.createdAt}</span><span>${available} / ${product.parts.length} 个配件可用</span></div>
            </div>
            <div class="detail-location"><small>当前库位</small><strong>${item.location}</strong></div>
          </div>
          <div class="parts-heading"><h3>零部件全景</h3><span>寄出后状态将立即更新</span></div>
          <div class="parts-list">
            ${product.parts
              .map(([code, name]) => {
                const shipment = shipmentFor(item, code);
                const shipped = Boolean(shipment);
                return `<div class="part-row ${shipped ? "shipped" : ""}">
                  <span class="part-status-icon">${shipped ? icons.close : icons.check}</span>
                  <div><div class="part-code">${code}</div><div class="part-name">${name}</div></div>
                  ${
                    shipped
                      ? `<span class="shipped-label">已寄出（${escapeHtml(shipmentOrderId(shipment))}）</span>`
                      : `<button class="button button-ghost button-small" data-ship="${code}">${icons.send} 寄出</button>`
                  }
                </div>`;
              })
              .join("")}
          </div>
        </div>
        <footer class="modal-footer">
          <button class="button button-secondary" data-location-edit="${item.id}">${icons.pin} 修改库位</button>
          <button class="button button-primary" data-close>完成</button>
        </footer>
      </section>
    </div>
  `;
};

const splitModal = () => {
  const product = state.products[0];
  return `
    <div class="modal-backdrop" data-close-modal>
      <form class="modal modal-wide" id="split-form" role="dialog" aria-modal="true" novalidate>
        <header class="modal-header"><h2>录入拆包</h2><button type="button" class="icon-button" data-close>${icons.close}</button></header>
        <div class="modal-body">
          <div class="form-grid">
            <div class="field full">
              <label for="split-sku">选择产品 SKU</label>
              <select id="split-sku" name="sku" required>
                ${state.products.map((p) => `<option value="${p.sku}">${p.sku} · ${p.name}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="split-created-at">录入时间</label>
              <input id="split-created-at" name="createdAt" type="datetime-local" value="${nowLocalMinute()}" required />
              <span class="field-help">默认为当前时间，可按实际情况调整</span>
            </div>
            <div class="field">
              <label for="split-location">存放库位</label>
              <input id="split-location" name="location" placeholder="例如 A-1-01" required />
              <span class="field-help">必填，例如 A-1-01</span>
            </div>
          </div>
          <div class="form-alert" id="split-form-error" role="alert" hidden></div>
          <section class="form-section">
            <div class="form-section-head"><h3>本次已寄出的配件</h3><span class="section-subtitle">未勾选的默认为在库</span></div>
            <div class="check-list" id="split-parts">${partsChecks(product)}</div>
          </section>
        </div>
        <footer class="modal-footer"><button type="button" class="button button-secondary" data-close>取消</button><button class="button button-primary" id="split-submit" type="submit">确认入库</button></footer>
      </form>
    </div>
  `;
};

const partsChecks = (product) =>
  product.parts
    .map(
      ([code, name]) => `<label class="check-item">
        <input type="checkbox" name="shipped" value="${code}" />
        <span class="check-copy"><strong>${code}</strong><span>${name}</span></span>
      </label>`,
    )
    .join("");

const productModal = (sku = null) => {
  const product = sku ? productFor(sku) : null;
  const parts = product?.parts || [
    ["Part 1", ""],
    ["Part 2", ""],
  ];
  return `
    <div class="modal-backdrop" data-close-modal>
      <form class="modal modal-wide" id="product-form" role="dialog" aria-modal="true">
        <header class="modal-header"><h2>${product ? "产品原型详情" : "新建产品原型"}</h2><button type="button" class="icon-button" data-close>${icons.close}</button></header>
        <div class="modal-body">
          <div class="form-grid">
            <div class="field">
              <label for="product-sku">SKU 编码</label>
              <input id="product-sku" name="sku" value="${product?.sku || ""}" placeholder="例如 FRN-123" ${product ? "readonly" : ""} required />
            </div>
            <div class="field">
              <label for="product-name">产品名称 / 描述</label>
              <input id="product-name" name="name" value="${product?.name || ""}" placeholder="例如 三门木质衣柜 · 胡桃木色" required />
            </div>
          </div>
          <section class="form-section">
            <div class="form-section-head"><h3>标准零部件清单</h3><button class="button button-ghost button-small" id="add-part" type="button">${icons.plus} 添加零部件</button></div>
            <div id="dynamic-parts">
              ${parts.map((part) => dynamicPart(part[0], part[1])).join("")}
            </div>
          </section>
        </div>
        <footer class="modal-footer"><button type="button" class="button button-secondary" data-close>取消</button><button class="button button-primary" type="submit">${product ? "保存修改" : "创建产品"}</button></footer>
      </form>
    </div>
  `;
};

const dynamicPart = (code = "", name = "") => `
  <div class="dynamic-part">
    <input name="part-code" value="${escapeHtml(code)}" placeholder="部件代号" required />
    <input name="part-name" value="${escapeHtml(name)}" placeholder="部件名称 / 描述" required />
    <button type="button" class="remove-part" aria-label="删除零部件">${icons.trash}</button>
  </div>
`;

function generateId() {
  const date = new Date();
  const ymd = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("");
  let sequence = state.inventory.filter((item) => item.id.startsWith(`INV-${ymd}-`)).length + 1;
  let id = `INV-${ymd}-${String(sequence).padStart(3, "0")}`;
  while (state.inventory.some((item) => item.id === id)) {
    sequence += 1;
    id = `INV-${ymd}-${String(sequence).padStart(3, "0")}`;
  }
  return id;
}

function nowLocalMinute() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  const page =
    state.page === "dashboard"
      ? dashboard()
      : state.page === "inventory"
        ? inventoryPage()
        : productsPage();
  let modal = "";
  if (state.modal === "detail") modal = detailModal();
  if (state.modal === "split") modal = splitModal();
  if (state.modal === "product") modal = productModal(state.selectedId);
  app.innerHTML = `<div class="app-shell">${nav()}${page}${mobileNav()}${modal}</div>`;
  document.body.style.overflow = state.modal ? "hidden" : "";
}

function toast(message) {
  const root = document.querySelector("#toast-root");
  root.innerHTML = `<div class="toast">${icons.check}<span>${message}</span></div>`;
  setTimeout(() => (root.innerHTML = ""), 2600);
}

function showSplitError(message, field = null) {
  const error = document.querySelector("#split-form-error");
  if (error) {
    error.textContent = message;
    error.hidden = false;
  }
  field?.classList.add("invalid");
  field?.focus();
}

function submitSplitForm(form) {
  const submitButton = form.querySelector("#split-submit");
  const skuField = form.elements.sku;
  const createdAtField = form.elements.createdAt;
  const locationField = form.elements.location;
  const sku = String(skuField?.value || "").trim();
  const createdAt = String(createdAtField?.value || "").trim();
  const id = generateId();
  const location = String(locationField?.value || "").trim().toUpperCase();

  form.querySelectorAll(".invalid").forEach((field) => field.classList.remove("invalid"));
  const error = form.querySelector("#split-form-error");
  if (error) error.hidden = true;

  if (!sku || !productFor(sku)) {
    showSplitError("请选择有效的产品 SKU。", skuField);
    return;
  }
  if (!createdAt) {
    showSplitError("请选择录入时间。", createdAtField);
    return;
  }
  if (!location) {
    showSplitError("请输入存放库位，例如 A-1-01。", locationField);
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "正在入库…";

  const data = new FormData(form);
  const record = {
    id,
    sku,
    location,
    createdAt: createdAt.replace("T", " "),
    shipped: data.getAll("shipped"),
  };
  state.inventory.unshift(record);

  if (!save()) {
    state.inventory.shift();
    submitButton.disabled = false;
    submitButton.textContent = "确认入库";
    showSplitError("数据保存失败，请检查浏览器存储权限后重试。");
    return;
  }

  state.modal = null;
  state.page = "inventory";
  render();
  toast(`拆包库存 ${id} 已录入`);
}

app.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    state.page = pageButton.dataset.page;
    state.query = "";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const modalButton = event.target.closest("[data-modal]");
  if (modalButton) {
    state.modal = modalButton.dataset.modal;
    state.selectedId = null;
    render();
    return;
  }

  const detail = event.target.closest("[data-detail]");
  if (detail) {
    state.selectedId = detail.dataset.detail;
    state.modal = "detail";
    render();
    return;
  }

  const productRow = event.target.closest("[data-product]");
  if (productRow) {
    state.selectedId = productRow.dataset.product;
    state.modal = "product";
    render();
    return;
  }

  if (
    event.target.closest("[data-close]") ||
    event.target.matches("[data-close-modal]")
  ) {
    state.modal = null;
    state.selectedId = null;
    render();
    return;
  }

  const shipButton = event.target.closest("[data-ship]");
  if (shipButton) {
    const item = state.inventory.find((record) => record.id === state.selectedId);
    if (item && !isShipped(item, shipButton.dataset.ship)) {
      const partCode = shipButton.dataset.ship;
      const orderId = window.prompt(`请输入 ${partCode} 对应的 Order ID`);
      if (orderId === null) return;
      if (!orderId.trim()) {
        toast("Order ID 不能为空");
        return;
      }
      item.shipped.push({
        partCode,
        orderId: orderId.trim(),
        shippedAt: nowLocalMinute().replace("T", " "),
      });
      if (!save()) {
        item.shipped.pop();
        toast("寄出记录保存失败，请重试");
        return;
      }
      render();
      toast(`${partCode} 已寄出（${orderId.trim()}）`);
    }
    return;
  }

  const locationButton = event.target.closest("[data-location-edit]");
  if (locationButton) {
    const item = state.inventory.find((record) => record.id === locationButton.dataset.locationEdit);
    const next = window.prompt("请输入新的库位", item.location);
    if (next?.trim()) {
      item.location = next.trim().toUpperCase();
      save();
      render();
      toast("库位已更新");
    }
    return;
  }

  if (event.target.closest("#add-part")) {
    document.querySelector("#dynamic-parts").insertAdjacentHTML("beforeend", dynamicPart(`Part ${document.querySelectorAll(".dynamic-part").length + 1}`, ""));
    return;
  }

  const removeButton = event.target.closest(".remove-part");
  if (removeButton && document.querySelectorAll(".dynamic-part").length > 1) {
    removeButton.closest(".dynamic-part").remove();
  }
});

app.addEventListener("input", (event) => {
  if (event.target.closest("#split-form")) {
    event.target.classList.remove("invalid");
    const error = document.querySelector("#split-form-error");
    if (error) error.hidden = true;
  }
  if (event.target.id === "main-search") {
    state.query = event.target.value;
    const cursor = event.target.selectionStart;
    render();
    const input = document.querySelector("#main-search");
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
  }
  if (event.target.id === "product-search") {
    const value = event.target.value.toLowerCase();
    document.querySelectorAll(".product-table tbody tr").forEach((row) => {
      row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none";
    });
  }
});

app.addEventListener("change", (event) => {
  if (event.target.id === "location-filter") {
    state.location = event.target.value;
    render();
  }
  if (event.target.id === "status-filter") {
    state.status = event.target.value;
    render();
  }
  if (event.target.id === "split-sku") {
    const product = productFor(event.target.value);
    document.querySelector("#split-parts").innerHTML = partsChecks(product);
  }
});

app.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id === "split-form") {
    submitSplitForm(event.target);
    return;
  }

  if (event.target.id === "product-form") {
    const data = new FormData(event.target);
    const sku = data.get("sku").trim().toUpperCase();
    const codes = data.getAll("part-code").map((value) => value.trim());
    const names = data.getAll("part-name").map((value) => value.trim());
    const parts = codes.map((code, index) => [code, names[index]]);
    const existing = productFor(sku);
    if (existing && state.selectedId !== sku) {
      toast("SKU 已存在，请使用其他编码");
      return;
    }
    if (new Set(codes).size !== codes.length) {
      toast("部件代号不能重复");
      return;
    }
    if (existing) {
      existing.name = data.get("name").trim();
      existing.parts = parts;
    } else {
      state.products.push({ sku, name: data.get("name").trim(), parts });
    }
    save();
    state.modal = null;
    state.selectedId = null;
    state.page = "products";
    render();
    toast(existing ? "产品原型已更新" : "产品原型已创建");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.modal) {
    state.modal = null;
    state.selectedId = null;
    render();
  }
});

render();
