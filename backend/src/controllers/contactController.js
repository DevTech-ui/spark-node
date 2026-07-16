const ContactMessage = require('../models/ContactMessage');
const { asyncHandler } = require('../utils/asyncHandler');

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, company, message } = req.body;
  await ContactMessage.create({ name, email, company, message });
  res.status(201).json({ success: true });
});

module.exports = { submitContact };
