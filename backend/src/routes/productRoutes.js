const { Router } = require('express');
const { listProducts, getProductBySlug } = require('../controllers/productController');

const router = Router();

router.get('/', listProducts);
router.get('/:slug', getProductBySlug);

module.exports = router;
