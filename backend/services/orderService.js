const PRICE_LIST = {
  Shirt: 10,
  Pants: 15,
  Saree: 20,
};

const STATUS_FLOW = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

const orders = [];
let orderCounter = 1;

const validateGarments = (garments) => {
  if (!Array.isArray(garments) || garments.length === 0) {
    throw new Error("At least one garment is required.");
  }

  return garments.map((garment) => {
    const type = typeof garment.type === "string" ? garment.type.trim() : "";
    const quantity = Number(garment.quantity);

    if (!PRICE_LIST[type]) {
      throw new Error("Garment type must be Shirt, Pants, or Saree.");
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Garment quantity must be a positive integer.");
    }

    return {
      type,
      quantity,
      unitPrice: PRICE_LIST[type],
      lineTotal: PRICE_LIST[type] * quantity,
    };
  });
};

const createOrder = (payload) => {
  const customerName =
    typeof payload.customerName === "string" ? payload.customerName.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";

  if (!customerName) {
    throw new Error("Customer name is required.");
  }

  if (!/^\d{10}$/.test(phone)) {
    throw new Error("Phone must be a 10-digit number.");
  }

  const garments = validateGarments(payload.garments);
  const total = garments.reduce((sum, garment) => sum + garment.lineTotal, 0);

  const order = {
    orderId: `ORD-${Date.now()}-${orderCounter}`,
    customerName,
    phone,
    garments,
    total,
    status: "RECEIVED",
    createdAt: new Date().toISOString(),
  };

  orderCounter += 1;
  orders.push(order);

  return order;
};

const updateOrderStatus = (orderId, nextStatus) => {
  const order = orders.find((item) => item.orderId === orderId);

  if (!order) {
    throw new Error("Order not found.");
  }

  if (typeof nextStatus !== "string" || !STATUS_FLOW.includes(nextStatus)) {
    throw new Error("Invalid status.");
  }

  const currentIndex = STATUS_FLOW.indexOf(order.status);
  const nextIndex = STATUS_FLOW.indexOf(nextStatus);

  if (nextIndex !== currentIndex + 1) {
    throw new Error(
      "Invalid status transition. Allowed flow: RECEIVED -> PROCESSING -> READY -> DELIVERED."
    );
  }

  order.status = nextStatus;
  return order;
};

const getOrders = (filters = {}) => {
  const statusFilter =
    typeof filters.status === "string" ? filters.status.trim().toUpperCase() : "";
  const customerNameFilter =
    typeof filters.customerName === "string"
      ? filters.customerName.trim().toLowerCase()
      : "";
  const phoneFilter =
    typeof filters.phone === "string" ? filters.phone.trim() : "";

  return orders.filter((order) => {
    const matchesStatus = statusFilter ? order.status === statusFilter : true;
    const matchesCustomerName = customerNameFilter
      ? order.customerName.toLowerCase().includes(customerNameFilter)
      : true;
    const matchesPhone = phoneFilter ? order.phone.includes(phoneFilter) : true;

    return matchesStatus && matchesCustomerName && matchesPhone;
  });
};

const getDashboardStats = () => {
  const ordersPerStatus = STATUS_FLOW.reduce((accumulator, status) => {
    accumulator[status] = 0;
    return accumulator;
  }, {});

  let totalRevenue = 0;

  orders.forEach((order) => {
    ordersPerStatus[order.status] += 1;
    totalRevenue += order.total;
  });

  return {
    totalOrders: orders.length,
    totalRevenue,
    ordersPerStatus,
  };
};

module.exports = {
  createOrder,
  updateOrderStatus,
  getOrders,
  getDashboardStats,
};
