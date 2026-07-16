const Product = require('../models/Product');
const { asyncHandler } = require('../utils/asyncHandler');

const listProducts = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const products = await Product.find(filter).sort({ featured: -1, createdAt: 1 });
  res.json(products.map((p) => p.toPublicJSON()));
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) {
    return res.status(404).json({ message: 'Template not found' });
  }
  res.json(product.toPublicJSON());
});

module.exports = { listProducts, getProductBySlug };
