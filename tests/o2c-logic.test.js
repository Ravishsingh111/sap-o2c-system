const assert = require("assert");
const path = require("path");

const logic = require(path.join(__dirname, "..", "public", "o2c-logic.js"));

const baseState = {
  company: { currency: "INR" },
  customer: { customerName: "ABC Enterprises" },
  material: { materialCode: "LAPTOP-001", availableStock: 100 },
  pricing: { unitPrice: 50000 },
  salesOrders: [],
  activities: []
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function fakeStamp() {
  return "17 Apr 2026, 10:30 am";
}

function testCreateSalesOrder() {
  const result = logic.createSalesOrder(
    clone(baseState),
    {
      customerName: "ABC Enterprises",
      materialCode: "LAPTOP-001",
      quantity: 10,
      orderType: "OR",
      requestedDate: "2026-04-18"
    },
    fakeStamp
  );

  assert.ok(result.order);
  assert.equal(result.order.netValue, 500000);
  assert.equal(result.order.status, "Open");
}

function testRejectsInvalidQuantity() {
  const result = logic.createSalesOrder(
    clone(baseState),
    {
      customerName: "ABC Enterprises",
      materialCode: "LAPTOP-001",
      quantity: 0,
      orderType: "OR",
      requestedDate: "2026-04-18"
    },
    fakeStamp
  );

  assert.equal(result.error, "Enter a valid quantity.");
}

function testRejectsInsufficientStock() {
  const result = logic.createSalesOrder(
    clone(baseState),
    {
      customerName: "ABC Enterprises",
      materialCode: "LAPTOP-001",
      quantity: 999,
      orderType: "OR",
      requestedDate: "2026-04-18"
    },
    fakeStamp
  );

  assert.equal(result.error, "Insufficient stock for this order.");
}

function testProgression() {
  const state = clone(baseState);
  state.salesOrders.push({
    id: "SO50001",
    customerName: "ABC Enterprises",
    materialCode: "LAPTOP-001",
    quantity: 10,
    orderType: "OR",
    requestedDate: "2026-04-18",
    netValue: 500000,
    status: "Open",
    deliveryId: "",
    billingId: "",
    paymentId: "",
    createdAt: fakeStamp()
  });

  const delivered = logic.progressOrder(state, "SO50001", "deliver");
  assert.equal(delivered.state.salesOrders[0].status, "Delivered");
  assert.equal(delivered.state.material.availableStock, 90);

  const billed = logic.progressOrder(delivered.state, "SO50001", "bill");
  assert.equal(billed.state.salesOrders[0].status, "Billed");
  assert.ok(billed.state.salesOrders[0].billingId.startsWith("INV"));

  const paid = logic.progressOrder(billed.state, "SO50001", "pay");
  assert.equal(paid.state.salesOrders[0].status, "Paid");
  assert.ok(paid.state.salesOrders[0].paymentId.startsWith("PAY"));
}

function testInvalidTransition() {
  const state = clone(baseState);
  state.salesOrders.push({
    id: "SO50002",
    customerName: "ABC Enterprises",
    materialCode: "LAPTOP-001",
    quantity: 10,
    orderType: "OR",
    requestedDate: "2026-04-18",
    netValue: 500000,
    status: "Open",
    deliveryId: "",
    billingId: "",
    paymentId: "",
    createdAt: fakeStamp()
  });

  const result = logic.progressOrder(state, "SO50002", "bill");
  assert.equal(result.error, "Invalid status transition.");
}

function testKpis() {
  const summary = logic.summarizeKPIs([
    { status: "Open", netValue: 500000 },
    { status: "Delivered", netValue: 250000 },
    { status: "Billed", netValue: 100000 },
    { status: "Paid", netValue: 80000 }
  ]);

  assert.equal(summary.salesOrders, 4);
  assert.equal(summary.delivered, 3);
  assert.equal(summary.billed, 2);
  assert.equal(summary.payments, 1);
  assert.equal(summary.revenue, 180000);
}

testCreateSalesOrder();
testRejectsInvalidQuantity();
testRejectsInsufficientStock();
testProgression();
testInvalidTransition();
testKpis();

console.log("All O2C logic tests passed.");
