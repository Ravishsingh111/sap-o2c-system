const storageKey = "sap-o2c-system-state-v2";

const defaultState = {
  company: {
    companyCode: "KTPL",
    companyName: "KIIT Trading Pvt. Ltd.",
    country: "India",
    currency: "INR",
    fiscalYear: "April - March",
    salesOrganization: "1000",
    distributionChannel: "10",
    division: "00",
    plant: "KP01",
    storageLocation: "SL01"
  },
  customer: {
    customerCode: "C1000",
    customerName: "ABC Enterprises",
    city: "Bhubaneswar",
    paymentTerms: "Immediate"
  },
  material: {
    materialCode: "LAPTOP-001",
    materialName: "Business Laptop",
    unit: "EA",
    availableStock: 100
  },
  pricing: {
    conditionType: "PR00",
    unitPrice: 50000
  },
  salesOrders: [],
  activities: []
};

const companyFields = [
  ["companyCode", "Company Code"],
  ["companyName", "Company Name"],
  ["country", "Country"],
  ["currency", "Currency"],
  ["fiscalYear", "Fiscal Year"],
  ["salesOrganization", "Sales Organization"],
  ["distributionChannel", "Distribution Channel"],
  ["division", "Division"],
  ["plant", "Plant"],
  ["storageLocation", "Storage Location"]
];

const customerFields = [
  ["customerCode", "Customer Code"],
  ["customerName", "Customer Name"],
  ["city", "City"],
  ["paymentTerms", "Payment Terms"]
];

const materialFields = [
  ["materialCode", "Material Code"],
  ["materialName", "Material Name"],
  ["unit", "Unit"],
  ["availableStock", "Available Stock", "number"]
];

const pricingFields = [
  ["conditionType", "Condition Type"],
  ["unitPrice", "Unit Price (INR)", "number"]
];

const salesOrderFields = [
  ["customerName", "Sold-to Party"],
  ["materialCode", "Material"],
  ["quantity", "Order Quantity", "number"],
  ["orderType", "Order Type"],
  ["requestedDate", "Requested Delivery Date", "date"]
];

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      return structuredClone(defaultState);
    }
    return { ...structuredClone(defaultState), ...JSON.parse(saved) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function qs(id) {
  return document.getElementById(id);
}

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: state.company.currency || "INR",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function nowStamp() {
  return new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}

function addActivity(title, detail) {
  state.activities.unshift({
    id: O2CLogic.generateId("ACT"),
    title,
    detail,
    timestamp: nowStamp()
  });
  state.activities = state.activities.slice(0, 14);
  saveState();
}

function createField([key, label, type = "text"], value) {
  const template = qs("inputTemplate");
  const node = template.content.firstElementChild.cloneNode(true);
  const labelEl = node.querySelector(".field-label");
  const inputEl = node.querySelector(".field-input");
  labelEl.textContent = label;
  inputEl.name = key;
  inputEl.type = type;
  inputEl.value = value ?? "";
  if (type === "number") {
    inputEl.min = "0";
  }
  return node;
}

function buildForm(formId, title, fields, values, onSubmit, buttonLabel = "Save") {
  const form = qs(formId);
  if (!form) {
    return;
  }

  form.innerHTML = "";
  if (title) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    form.appendChild(heading);
  }

  fields.forEach((field) => {
    form.appendChild(createField(field, values[field[0]]));
  });

  const actions = document.createElement("div");
  actions.className = "form-actions";
  const button = document.createElement("button");
  button.type = "submit";
  button.className = "btn btn-primary";
  button.textContent = buttonLabel;
  actions.appendChild(button);
  form.appendChild(actions);

  form.onsubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    onSubmit(Object.fromEntries(formData.entries()));
  };
}

function updateShellFields() {
  document.querySelectorAll(".js-company-name").forEach((el) => {
    el.textContent = state.company.companyName;
  });
  document.querySelectorAll(".js-company-code").forEach((el) => {
    el.textContent = state.company.companyCode;
  });
}

function statusBadgeClass(status) {
  return status === "Paid" ? "badge done" : "badge pending";
}

function renderKpis() {
  const container = qs("kpiGrid");
  if (!container) {
    return;
  }
  const summary = O2CLogic.summarizeKPIs(state.salesOrders);
  const cards = [
    ["Sales Orders", summary.salesOrders, "Created SD documents"],
    ["Delivered", summary.delivered, "Outbound deliveries with PGI"],
    ["Billed", summary.billed, "Invoices created in billing"],
    ["Payments", summary.payments, "Incoming receipts cleared"],
    ["Revenue", currency(summary.revenue), "Total billed value"]
  ];

  container.innerHTML = cards
    .map(
      ([label, value, note]) => `
        <article class="kpi-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <span>${note}</span>
        </article>
      `
    )
    .join("");
}

function renderOrgSnapshot() {
  const snapshot = qs("orgSnapshot");
  if (snapshot) {
    const tiles = [
      ["Company Code", state.company.companyCode],
      ["Sales Org", state.company.salesOrganization],
      ["Dist. Channel", state.company.distributionChannel],
      ["Division", state.company.division],
      ["Plant", state.company.plant],
      ["Storage Location", state.company.storageLocation]
    ];
    snapshot.innerHTML = tiles
      .map(
        ([label, value]) => `
          <article class="tile">
            <span>${label}</span>
            <strong>${value}</strong>
          </article>
        `
      )
      .join("");
  }

  const assignments = qs("assignmentCards");
  if (assignments) {
    const cards = [
      ["Company to Sales Org", `${state.company.companyCode} assigned to ${state.company.salesOrganization}`],
      ["Sales Area", `${state.company.salesOrganization} / ${state.company.distributionChannel} / ${state.company.division}`],
      ["Plant Assignment", `${state.company.plant} serves the active sales area`],
      ["Storage Location", `${state.company.storageLocation} used for inventory issue`],
      ["Fiscal Context", `${state.company.fiscalYear} fiscal year and ${state.company.currency} currency`],
      ["Country Schema", `${state.company.country} organizational landscape`]
    ];
    assignments.innerHTML = cards
      .map(
        ([label, value]) => `
          <article class="tile">
            <span>${label}</span>
            <strong>${value}</strong>
          </article>
        `
      )
      .join("");
  }

  const summaryTable = qs("orgSummaryTable");
  if (summaryTable) {
    const rows = [
      ["Company Code", state.company.companyCode, "OX02"],
      ["Sales Organization", state.company.salesOrganization, "OVX5"],
      ["Distribution Channel", state.company.distributionChannel, "Customizing"],
      ["Division", state.company.division, "Customizing"],
      ["Sales Org to Company Code", `${state.company.salesOrganization} -> ${state.company.companyCode}`, "OVX3"],
      ["Plant", state.company.plant, "Logistics Org"],
      ["Storage Location", state.company.storageLocation, "Inventory Org"]
    ];
    summaryTable.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Object</th>
            <th>Configured Value</th>
            <th>Reference</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              ([obj, value, ref]) => `
                <tr>
                  <td>${obj}</td>
                  <td>${value}</td>
                  <td>${ref}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    `;
  }
}

function renderDocumentFlow() {
  const container = qs("documentFlow");
  if (!container) {
    return;
  }

  const steps = [
    ["Inquiry", "Business context defined"],
    ["Quotation", "Pre-sales offer maintained"],
    ["Sales Order", `${state.salesOrders.length} sales documents available`],
    ["Delivery", `${state.salesOrders.filter((o) => ["Delivered", "Billed", "Paid"].includes(o.status)).length} processed for shipping`],
    ["Billing", `${state.salesOrders.filter((o) => ["Billed", "Paid"].includes(o.status)).length} invoices created`],
    ["Payment", `${state.salesOrders.filter((o) => o.status === "Paid").length} receipts posted and cleared`]
  ];

  container.innerHTML = steps
    .map(
      ([title, detail], index) => `
        <article class="flow-step">
          <div class="flow-index">${index + 1}</div>
          <div>
            <strong>${title}</strong>
            <div class="small-label">${detail}</div>
          </div>
          <div class="flow-status">Monitored</div>
        </article>
      `
    )
    .join("");
}

function renderCompanyForm() {
  buildForm("companyForm", "", companyFields, state.company, (values) => {
    state.company = { ...state.company, ...values };
    saveState();
    addActivity("Enterprise structure updated", `${state.company.companyName} organizational settings were refreshed.`);
    render();
  });
}

function renderMasterForms() {
  buildForm("customerForm", "XD01 - Customer Master", customerFields, state.customer, (values) => {
    state.customer = { ...state.customer, ...values };
    saveState();
    addActivity("Customer master maintained", `${state.customer.customerName} was updated for order processing.`);
    render();
  });

  buildForm("materialForm", "MM01 - Material Master", materialFields, state.material, (values) => {
    state.material = {
      ...state.material,
      ...values,
      availableStock: Number(values.availableStock || 0)
    };
    saveState();
    addActivity("Material master maintained", `${state.material.materialCode} stock updated to ${state.material.availableStock}.`);
    render();
  });

  buildForm("pricingForm", "VK11 - Pricing Condition", pricingFields, state.pricing, (values) => {
    state.pricing = {
      ...state.pricing,
      ...values,
      unitPrice: Number(values.unitPrice || 0)
    };
    saveState();
    addActivity("Pricing condition maintained", `${state.pricing.conditionType} set to ${currency(state.pricing.unitPrice)}.`);
    render();
  });
}

function renderMasterSnapshot() {
  const container = qs("masterSnapshot");
  if (!container) {
    return;
  }
  container.innerHTML = `
    <article class="tile">
      <span>Customer</span>
      <strong>${state.customer.customerName}</strong>
      <div class="small-label">${state.customer.customerCode} · ${state.customer.city}</div>
    </article>
    <article class="tile">
      <span>Material</span>
      <strong>${state.material.materialCode}</strong>
      <div class="small-label">${state.material.materialName} · Stock ${state.material.availableStock}</div>
    </article>
    <article class="tile">
      <span>Pricing</span>
      <strong>${currency(state.pricing.unitPrice)}</strong>
      <div class="small-label">${state.pricing.conditionType} per ${state.material.unit}</div>
    </article>
  `;
}

function renderSalesOrderForm() {
  const defaults = {
    customerName: state.customer.customerName,
    materialCode: state.material.materialCode,
    quantity: 10,
    orderType: "OR",
    requestedDate: new Date().toISOString().slice(0, 10)
  };

  buildForm("salesOrderForm", "", salesOrderFields, defaults, (formValues) => {
    const result = O2CLogic.createSalesOrder(state, formValues, nowStamp);
    if (result.error) {
      window.alert(result.error);
      return;
    }
    state.salesOrders.unshift(result.order);
    saveState();
    addActivity(
      "Sales order created",
      `${result.order.id} created in VA01 for ${result.order.quantity} units worth ${currency(result.order.netValue)}.`
    );
    render();
  }, "Create Sales Order");
}

function renderSalesOrderTable() {
  const container = qs("salesOrderTable");
  if (!container) {
    return;
  }
  if (!state.salesOrders.length) {
    container.innerHTML = `<div class="empty-state">No sales orders available. Load demo data or create a new order.</div>`;
    return;
  }

  container.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Sales Order</th>
          <th>Sold-to Party</th>
          <th>Material</th>
          <th>Qty</th>
          <th>Net Value</th>
          <th>Status</th>
          <th>Requested Date</th>
        </tr>
      </thead>
      <tbody>
        ${state.salesOrders
          .map(
            (order) => `
              <tr>
                <td>${order.id}</td>
                <td>${order.customerName}</td>
                <td>${order.materialCode}</td>
                <td>${order.quantity}</td>
                <td>${currency(order.netValue)}</td>
                <td><span class="${statusBadgeClass(order.status)}">${order.status}</span></td>
                <td>${order.requestedDate}</td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderSalesPipeline() {
  const container = qs("salesPipeline");
  if (!container) {
    return;
  }
  const open = state.salesOrders.filter((o) => o.status === "Open").length;
  const delivered = state.salesOrders.filter((o) => o.status === "Delivered").length;
  const billed = state.salesOrders.filter((o) => o.status === "Billed").length;
  const paid = state.salesOrders.filter((o) => o.status === "Paid").length;
  container.innerHTML = `
    <article class="tile"><span>Open Orders</span><strong>${open}</strong></article>
    <article class="tile"><span>Ready for Billing</span><strong>${delivered}</strong></article>
    <article class="tile"><span>Open Receivables</span><strong>${billed}</strong></article>
    <article class="tile"><span>Completed O2C Cycles</span><strong>${paid}</strong></article>
  `;
}

function nextAction(order) {
  if (order.status === "Open") {
    return { label: "Create Delivery", action: "deliver" };
  }
  if (order.status === "Delivered") {
    return { label: "Create Billing", action: "bill" };
  }
  if (order.status === "Billed") {
    return { label: "Post Payment", action: "pay" };
  }
  return null;
}

function progressOrder(orderId, action) {
  const result = O2CLogic.progressOrder(state, orderId, action);
  if (result.error === "Order not found.") {
    return;
  }
  if (result.error === "Invalid status transition.") {
    window.alert(result.error);
    return;
  }

  state = result.state;
  const order = state.salesOrders.find((item) => item.id === orderId);
  if (action === "bill") {
    addActivity("Billing document created", `${order.billingId} raised for ${order.id} with value ${currency(order.netValue)}.`);
  } else if (result.event) {
    addActivity(result.event.title, result.event.detail);
  }
  saveState();
  render();
}

function renderWorklist(containerId, orders, emptyMessage) {
  const container = qs(containerId);
  if (!container) {
    return;
  }
  if (!orders.length) {
    container.innerHTML = `<div class="empty-state">${emptyMessage}</div>`;
    return;
  }

  container.innerHTML = orders
    .map((order) => {
      const action = nextAction(order);
      const docs = `Delivery ${order.deliveryId || "-"} | Billing ${order.billingId || "-"} | Payment ${order.paymentId || "-"}`;
      const button =
        action &&
        ((containerId === "deliveryQueue" && action.action === "deliver") ||
          (containerId === "billingQueue" && action.action === "bill") ||
          (containerId === "accountingQueue" && action.action === "pay"))
          ? `<button class="btn btn-secondary" data-action="${action.action}" data-order-id="${order.id}">${action.label}</button>`
          : "";

      return `
        <article class="work-item">
          <div class="work-top">
            <h3>${order.id}</h3>
            <span class="${statusBadgeClass(order.status)}">${order.status}</span>
          </div>
          <div class="work-meta">${order.customerName} | ${order.materialCode} | Qty ${order.quantity} | ${currency(order.netValue)}</div>
          <div class="work-docs">${docs}</div>
          ${button}
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      progressOrder(button.dataset.orderId, button.dataset.action);
    });
  });
}

function renderDeliveryPage() {
  renderWorklist(
    "deliveryQueue",
    state.salesOrders.filter((o) => o.status === "Open"),
    "No sales orders are currently waiting for delivery creation."
  );
  renderWorklist(
    "deliveryLog",
    state.salesOrders.filter((o) => ["Delivered", "Billed", "Paid"].includes(o.status)),
    "No delivery documents have been created yet."
  );
}

function renderBillingPage() {
  renderWorklist(
    "billingQueue",
    state.salesOrders.filter((o) => o.status === "Delivered"),
    "No delivered orders are waiting for billing."
  );
  renderWorklist(
    "billingLog",
    state.salesOrders.filter((o) => ["Billed", "Paid"].includes(o.status)),
    "No billing documents have been generated yet."
  );
}

function renderAccountingPage() {
  renderWorklist(
    "accountingQueue",
    state.salesOrders.filter((o) => o.status === "Billed"),
    "No open receivables are waiting for payment posting."
  );
  renderWorklist(
    "accountingLog",
    state.salesOrders.filter((o) => o.status === "Paid"),
    "No customer items have been cleared yet."
  );

  const snapshot = qs("accountingSnapshot");
  if (snapshot) {
    const openReceivables = state.salesOrders
      .filter((o) => o.status === "Billed")
      .reduce((sum, o) => sum + o.netValue, 0);
    const cleared = state.salesOrders
      .filter((o) => o.status === "Paid")
      .reduce((sum, o) => sum + o.netValue, 0);
    snapshot.innerHTML = `
      <article class="tile"><span>Customer</span><strong>${state.customer.customerName}</strong></article>
      <article class="tile"><span>Open Receivables</span><strong>${currency(openReceivables)}</strong></article>
      <article class="tile"><span>Cleared Amount</span><strong>${currency(cleared)}</strong></article>
    `;
  }
}

function renderActivityFeed() {
  const container = qs("activityFeed");
  if (!container) {
    return;
  }
  if (!state.activities.length) {
    container.innerHTML = `<div class="empty-state">System activity will appear here once transactions are executed.</div>`;
    return;
  }

  container.innerHTML = state.activities
    .map(
      (item) => `
        <article class="activity-item">
          <strong>${item.title}</strong>
          <div>${item.detail}</div>
          <div class="hint">${item.timestamp}</div>
        </article>
      `
    )
    .join("");
}

function renderReportCard() {
  const container = qs("reportCard");
  if (!container) {
    return;
  }
  const paidOrders = state.salesOrders.filter((item) => item.status === "Paid");
  const billedValue = state.salesOrders
    .filter((item) => ["Billed", "Paid"].includes(item.status))
    .reduce((sum, item) => sum + item.netValue, 0);

  container.innerHTML = `
    <section class="report-section">
      <div class="section-kicker">Project Context</div>
      <h2>Order-to-Cash Summary</h2>
      <p>
        This application demonstrates the SAP SD Order-to-Cash cycle for
        <strong>${state.company.companyName}</strong> using company code <strong>${state.company.companyCode}</strong>,
        sales organization <strong>${state.company.salesOrganization}</strong>, plant <strong>${state.company.plant}</strong>,
        and storage location <strong>${state.company.storageLocation}</strong>.
      </p>
    </section>
    <section class="report-section">
      <h3>Configured Objects</h3>
      <ul>
        <li>Customer in XD01: ${state.customer.customerName} (${state.customer.customerCode})</li>
        <li>Material in MM01: ${state.material.materialCode} - ${state.material.materialName}</li>
        <li>Pricing in VK11: ${state.pricing.conditionType} at ${currency(state.pricing.unitPrice)} per ${state.material.unit}</li>
        <li>Sales orders in VA01: ${state.salesOrders.length}</li>
        <li>Total billed value in VF01: ${currency(billedValue)}</li>
        <li>Payments cleared in F-28/F-32: ${paidOrders.length}</li>
      </ul>
    </section>
    <section class="report-section">
      <h3>Document Flow</h3>
      <p>Inquiry -> Quotation -> Sales Order -> Delivery -> PGI -> Billing -> Payment Receipt -> Account Cleared</p>
    </section>
  `;
}

function seedDemoData() {
  state = structuredClone(defaultState);
  state.salesOrders = [
    {
      id: "SO51001",
      customerName: state.customer.customerName,
      materialCode: state.material.materialCode,
      quantity: 10,
      orderType: "OR",
      requestedDate: "2026-04-18",
      netValue: 500000,
      status: "Paid",
      deliveryId: "DL61001",
      billingId: "INV71001",
      paymentId: "PAY81001",
      createdAt: nowStamp()
    },
    {
      id: "SO51002",
      customerName: state.customer.customerName,
      materialCode: state.material.materialCode,
      quantity: 5,
      orderType: "OR",
      requestedDate: "2026-04-19",
      netValue: 250000,
      status: "Billed",
      deliveryId: "DL61002",
      billingId: "INV71002",
      paymentId: "",
      createdAt: nowStamp()
    },
    {
      id: "SO51003",
      customerName: state.customer.customerName,
      materialCode: state.material.materialCode,
      quantity: 8,
      orderType: "OR",
      requestedDate: "2026-04-21",
      netValue: 400000,
      status: "Open",
      deliveryId: "",
      billingId: "",
      paymentId: "",
      createdAt: nowStamp()
    }
  ];
  state.material.availableStock = 77;
  state.activities = [
    {
      id: "ACT10001",
      title: "System initialized",
      detail: "Demo enterprise structure, master data, and O2C transactions loaded.",
      timestamp: nowStamp()
    },
    {
      id: "ACT10002",
      title: "Completed cycle",
      detail: "SO51001 moved through delivery, billing, and payment clearing.",
      timestamp: nowStamp()
    },
    {
      id: "ACT10003",
      title: "Receivable open",
      detail: "SO51002 is billed and waiting for incoming payment posting.",
      timestamp: nowStamp()
    }
  ];
  saveState();
  render();
}

function resetSystem() {
  state = structuredClone(defaultState);
  saveState();
  render();
}

function attachGlobalActions() {
  const seed = qs("seedDataBtn");
  const reset = qs("resetDataBtn");
  const print = qs("printReportBtn");

  if (seed) {
    seed.addEventListener("click", seedDemoData);
  }
  if (reset) {
    reset.addEventListener("click", () => {
      if (window.confirm("Reset all local application data?")) {
        resetSystem();
      }
    });
  }
  if (print) {
    print.addEventListener("click", () => window.print());
  }
}

function render() {
  updateShellFields();
  renderKpis();
  renderOrgSnapshot();
  renderDocumentFlow();
  renderCompanyForm();
  renderMasterForms();
  renderMasterSnapshot();
  renderSalesOrderForm();
  renderSalesOrderTable();
  renderSalesPipeline();
  renderDeliveryPage();
  renderBillingPage();
  renderAccountingPage();
  renderActivityFeed();
  renderReportCard();
}

attachGlobalActions();
render();
