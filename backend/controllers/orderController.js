const {
  createOrder: createOrderService,
  updateOrderStatus: updateOrderStatusService,
  getOrders: getOrdersService,
} = require("../services/orderService");

const createOrder = (req, res) => {
  try {
    const order = createOrderService(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateOrderStatus = (req, res) => {
  try {
    const order = updateOrderStatusService(req.params.id, req.body.status);
    res.json(order);
  } catch (error) {
    const statusCode = error.message === "Order not found." ? 404 : 400;
    res.status(statusCode).json({ message: error.message });
  }
};

const getOrders = (req, res) => {
  const orders = getOrdersService(req.query);
  res.json(orders);
};

module.exports = {
  createOrder,
  updateOrderStatus,
  getOrders,
};
