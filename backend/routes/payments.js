const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Access denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid token' });
  }
};

// Mock payment data
let mockPayments = [];

// Get user payments
router.get('/', authenticateToken, (req, res) => {
  const userPayments = mockPayments.filter(p => p.userId === req.user.id);
  res.json(userPayments);
});

// Create Razorpay order
router.post('/razorpay/order', authenticateToken, (req, res) => {
  const { amount, currency = 'INR' } = req.body;

  // Mock Razorpay order creation
  const order = {
    id: `order_${Date.now()}`,
    amount: amount * 100, // Razorpay expects amount in paisa
    currency,
    status: 'created'
  };

  res.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    key: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock_key'
  });
});

// Verify Razorpay payment
router.post('/razorpay/verify', authenticateToken, (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  // Mock payment verification
  const payment = {
    id: `pay_${Date.now()}`,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    status: 'captured',
    amount: 100000, // Mock amount in paisa
    userId: req.user.id,
    createdAt: new Date()
  };

  mockPayments.push(payment);
  res.json({ success: true, payment });
});

// Create Stripe payment intent
router.post('/stripe/create-intent', authenticateToken, (req, res) => {
  const { amount, currency = 'inr' } = req.body;

  // Mock Stripe payment intent
  const paymentIntent = {
    id: `pi_${Date.now()}`,
    client_secret: `pi_${Date.now()}_secret_mock`,
    amount: amount * 100,
    currency,
    status: 'requires_payment_method'
  };

  res.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id
  });
});

// Confirm Stripe payment
router.post('/stripe/confirm', authenticateToken, (req, res) => {
  const { paymentIntentId } = req.body;

  // Mock payment confirmation
  const payment = {
    id: `pay_${Date.now()}`,
    paymentIntentId,
    status: 'succeeded',
    amount: 100000, // Mock amount in cents
    userId: req.user.id,
    createdAt: new Date()
  };

  mockPayments.push(payment);
  res.json({ success: true, payment });
});

module.exports = router;