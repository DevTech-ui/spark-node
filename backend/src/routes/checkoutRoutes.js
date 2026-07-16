const { Router } = require('express');
const { createOrder, payOrder, createPaymentSession } = require('../controllers/checkoutController');
const { validate } = require('../middleware/validate');
const { createOrderSchema, payOrderSchema, createPaymentSessionSchema } = require('../utils/schemas');

const router = Router();

router.post('/order', validate(createOrderSchema), createOrder);
router.post('/session', validate(createPaymentSessionSchema), createPaymentSession);
router.post('/pay', validate(payOrderSchema), payOrder);

module.exports = router;
