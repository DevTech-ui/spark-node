const crypto = require('crypto');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { getSquareClient } = require('../config/square');
const { asyncHandler } = require('../utils/asyncHandler');
const { WebhooksHelper } = require('square');

const PAYMENT_PROVIDERS = {
  taptapup: {
    envUrl: 'TAPTAPUP_CHECKOUT_URL',
    label: 'TapTapUp',
  },
  'google-pay': {
    envUrl: 'GOOGLE_PAY_CHECKOUT_URL',
    label: 'Google Pay',
  },
};

// Maps a Square Payment status onto our own order lifecycle.
function mapSquareStatus(squareStatus) {
  if (squareStatus === 'COMPLETED' || squareStatus === 'APPROVED') {
    return 'paid';
  }
  if (squareStatus === 'FAILED' || squareStatus === 'CANCELED') {
    return 'failed';
  }
  return 'pending';
}

// Step 1: create the order buyers pay for. No money moves yet — the buyer
// still has to complete Google Pay or Cash App Pay in step 2.
const createOrder = asyncHandler(async (req, res) => {
  const { slug, email, country } = req.body;

  const product = await Product.findOne({ slug });
  if (!product) {
    return res.status(404).json({ message: 'Template not found' });
  }

  const order = await Order.create({
    product: product._id,
    productName: product.name,
    priceCents: product.priceCents,
    email,
    country,
    status: 'pending',
  });

  res.status(201).json({ orderId: order._id.toString(), amount: product.priceCents });
});

// Step 2: charge the payment token (a "sourceId") that the Square Web
// Payments SDK produced client-side after the buyer completed Google Pay or
// Cash App Pay. This is the only place real money moves.
const payOrder = asyncHandler(async (req, res) => {
  const square = getSquareClient();
  if (!square) {
    return res.status(503).json({
      message: 'Checkout is not configured yet. Set SQUARE_ACCESS_TOKEN to enable purchases.',
    });
  }

  const { orderId, sourceId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (order.status === 'paid') {
    return res.json({ status: 'paid', orderId: order._id.toString() });
  }

  const response = await square.payments.create({
    sourceId,
    idempotencyKey: crypto.randomUUID(),
    amountMoney: { amount: BigInt(order.priceCents), currency: 'USD' },
    locationId: process.env.SQUARE_LOCATION_ID,
    referenceId: order._id.toString(),
    buyerEmailAddress: order.email,
    note: `${order.productName} — Assist Node template`,
  });

  const payment = response.payment;
  const status = mapSquareStatus(payment?.status);

  order.status = status;
  order.squarePaymentId = payment?.id;
  await order.save();

  if (status === 'failed') {
    return res.status(402).json({ message: 'Payment was not successful. Please try again.' });
  }

  res.json({ status, orderId: order._id.toString() });
});

function addTapTapUpParams(checkoutUrl) {
  if (process.env.TAPTAPUP_MERCHANT_ID) {
    checkoutUrl.searchParams.set('merchantId', process.env.TAPTAPUP_MERCHANT_ID);
  }
  if (process.env.TAPTAPUP_PRODUCT_ID) {
    checkoutUrl.searchParams.set('productId', process.env.TAPTAPUP_PRODUCT_ID);
  }
}

// Creates a hosted checkout session URL for the selected wallet provider.
// TAPTAPUP_CHECKOUT_URL must point to a browser-facing hosted checkout page.
// TAPTAPUP_API_BASE_URL is for server-to-server API calls, not redirects.
const createPaymentSession = asyncHandler(async (req, res) => {
  const { orderId, provider } = req.body;
  const config = PAYMENT_PROVIDERS[provider];

  const order = await Order.findById(orderId);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (order.status === 'paid') {
    return res.status(409).json({ message: 'This order has already been paid.' });
  }

  const checkoutBaseUrl = process.env[config.envUrl];
  if (!checkoutBaseUrl) {
    return res.status(503).json({
      message: `${config.label} checkout is not configured yet. Set ${config.envUrl} to enable it.`,
    });
  }

  const checkoutUrl = new URL(checkoutBaseUrl);
  if (provider === 'taptapup' && checkoutUrl.pathname.startsWith('/api/')) {
    return res.status(503).json({
      message: 'TapTapUp checkout URL must be a hosted checkout page, not TAPTAPUP_API_BASE_URL.',
    });
  }

  if (provider === 'taptapup') {
    addTapTapUpParams(checkoutUrl);
  }
  checkoutUrl.searchParams.set('orderId', order._id.toString());
  checkoutUrl.searchParams.set('amount', String(order.priceCents));
  checkoutUrl.searchParams.set('currency', 'USD');
  checkoutUrl.searchParams.set('email', order.email);
  checkoutUrl.searchParams.set('description', order.productName);
  checkoutUrl.searchParams.set('successUrl', `${process.env.SITE_URL || ''}/checkout/success?order=${order._id}`);
  checkoutUrl.searchParams.set('cancelUrl', `${process.env.SITE_URL || ''}/checkout/cancelled?order=${order._id}`);

  res.status(201).json({
    provider,
    checkoutUrl: checkoutUrl.toString(),
  });
});

// Handles asynchronous status updates for payment methods that don't settle
// instantly (Cash App Pay in particular, since the buyer approves on their
// phone after the API call above already returned).
const squareWebhook = asyncHandler(async (req, res) => {
  const signatureKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
  if (!signatureKey) {
    return res.status(503).end();
  }

  const rawBody = req.body.toString('utf8');
  const signature = req.headers['x-square-hmacsha256-signature'];
  const notificationUrl = process.env.SQUARE_WEBHOOK_NOTIFICATION_URL;

  const isValid = await WebhooksHelper.verifySignature({
    requestBody: rawBody,
    signatureHeader: signature,
    signatureKey,
    notificationUrl,
  });

  if (!isValid) {
    return res.status(400).send('Webhook signature verification failed');
  }

  const event = JSON.parse(rawBody);

  if (event.type === 'payment.updated') {
    const payment = event.data?.object?.payment;
    const referenceId = payment?.reference_id;
    const status = mapSquareStatus(payment?.status);

    if (referenceId) {
      await Order.findByIdAndUpdate(referenceId, { status, squarePaymentId: payment?.id });
    }
  }

  res.json({ received: true });
});

module.exports = { createOrder, payOrder, createPaymentSession, squareWebhook };
