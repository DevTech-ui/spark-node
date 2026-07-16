const Order = require('../models/Order');
const { asyncHandler } = require('../utils/asyncHandler');

const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order.toPublicJSON());
});

module.exports = { getOrder };
