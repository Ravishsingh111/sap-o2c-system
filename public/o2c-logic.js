(function attachO2CLogic(global) {
  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function generateId(prefix) {
    return `${prefix}${Math.floor(Math.random() * 90000 + 10000)}`;
  }

  function createSalesOrder(state, formValues, nowStamp) {
    const quantity = Number(formValues.quantity || 0);
    const availableStock = Number(state.material.availableStock || 0);
    const unitPrice = Number(state.pricing.unitPrice || 0);

    if (!quantity || quantity < 1) {
      return { error: "Enter a valid quantity." };
    }

    if (quantity > availableStock) {
      return { error: "Insufficient stock for this order." };
    }

    return {
      order: {
        id: generateId("SO"),
        customerName: formValues.customerName,
        materialCode: formValues.materialCode,
        quantity,
        orderType: formValues.orderType || "OR",
        requestedDate: formValues.requestedDate,
        netValue: quantity * unitPrice,
        status: "Open",
        deliveryId: "",
        billingId: "",
        paymentId: "",
        createdAt: nowStamp()
      }
    };
  }

  function progressOrder(state, orderId, action) {
    const nextState = clone(state);
    const order = nextState.salesOrders.find((item) => item.id === orderId);

    if (!order) {
      return { state: nextState, error: "Order not found." };
    }

    if (action === "deliver" && order.status === "Open") {
      order.status = "Delivered";
      order.deliveryId = generateId("DL");
      nextState.material.availableStock =
        Number(nextState.material.availableStock || 0) - Number(order.quantity || 0);
      return {
        state: nextState,
        event: {
          title: "Outbound delivery and PGI posted",
          detail: `${order.deliveryId} created for ${order.id}. Stock reduced by ${order.quantity}.`
        }
      };
    }

    if (action === "bill" && order.status === "Delivered") {
      order.status = "Billed";
      order.billingId = generateId("INV");
      return {
        state: nextState,
        event: {
          title: "Billing document created",
          detail: `${order.billingId} raised for ${order.id}.`
        }
      };
    }

    if (action === "pay" && order.status === "Billed") {
      order.status = "Paid";
      order.paymentId = generateId("PAY");
      return {
        state: nextState,
        event: {
          title: "Customer payment received",
          detail: `${order.paymentId} posted through F-28 and account cleared for ${order.id}.`
        }
      };
    }

    return { state: nextState, error: "Invalid status transition." };
  }

  function summarizeKPIs(orders) {
    const billed = orders.filter((item) => item.status === "Paid" || item.status === "Billed");
    const paid = orders.filter((item) => item.status === "Paid");
    const delivered = orders.filter((item) => ["Delivered", "Billed", "Paid"].includes(item.status));
    const revenue = billed.reduce((sum, item) => sum + Number(item.netValue || 0), 0);

    return {
      salesOrders: orders.length,
      delivered: delivered.length,
      billed: billed.length,
      payments: paid.length,
      revenue
    };
  }

  const api = {
    clone,
    generateId,
    createSalesOrder,
    progressOrder,
    summarizeKPIs
  };

  global.O2CLogic = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
