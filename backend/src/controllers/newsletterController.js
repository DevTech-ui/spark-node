const Subscriber = require('../models/Subscriber');
const { asyncHandler } = require('../utils/asyncHandler');

const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;
  await Subscriber.updateOne({ email }, { email }, { upsert: true });
  res.status(201).json({ success: true });
});

module.exports = { subscribe };
