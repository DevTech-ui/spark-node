const { Router, raw } = require('express');
const { squareWebhook } = require('../controllers/checkoutController');

const router = Router();

// Square requires the raw request body (as text) to verify the webhook signature.
router.post('/square', raw({ type: 'application/json' }), squareWebhook);

module.exports = router;
