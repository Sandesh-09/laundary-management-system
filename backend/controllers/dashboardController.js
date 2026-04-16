const { getDashboardStats } = require("../services/orderService");

const getDashboard = (req, res) => {
  const stats = getDashboardStats();
  res.json(stats);
};

module.exports = {
  getDashboard,
};
