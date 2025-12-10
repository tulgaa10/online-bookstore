// src/routes/cart.js
const express = require('express');
const { upsertCart, getCart, clearCart, getBook } = require('../models');
const { authRequired } = require('../middleware/auth');
const router = express.Router();

router.get('/', authRequired, (req, res) => {
  const items = getCart(req.user.id);
  res.json(items);
});

router.post('/add', authRequired, (req, res) => {
  const { bookId, qty } = req.body;
  const book = getBook(bookId);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (qty <= 0) return res.status(400).json({ error: 'qty must be positive' });
  upsertCart(req.user.id, bookId, qty);
  res.json({ ok: true });
});

router.post('/clear', authRequired, (req, res) => {
  clearCart(req.user.id);
  res.json({ ok: true });
});

module.exports = router;
