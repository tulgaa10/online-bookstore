// src/routes/orders.js
const express = require('express');
const { getCart, createOrder, clearCart, updateOrderStatus } = require('../models');
const { authRequired, adminOnly } = require('../middleware/auth');
const mockPayment = require('../utils/mockPayment');
const router = express.Router();

router.post('/checkout', authRequired, async (req, res) => {
  const userId = req.user.id;
  const items = getCart(userId);
  if (!items || items.length === 0) return res.status(400).json({ error: 'Cart empty' });
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  // mock payment
  const paid = await mockPayment.process({ userId, amount: total, card: req.body.card || 'mock' });
  if (!paid) return res.status(502).json({ error: 'Payment failed' });
  const order = createOrder({ user_id: userId, items, total });
  clearCart(userId);
  res.json(order);
});

router.put('/:id/status', authRequired, adminOnly, (req, res) => {
  const { status } = req.body;
  const updated = updateOrderStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Order not found' });
  res.json(updated);
});

module.exports = router;
