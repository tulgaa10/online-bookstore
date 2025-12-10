// src/routes/books.js
const express = require('express');
const { searchBooks, getBook, addBook, updateBook } = require('../models');
const { authRequired, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.get('/search', (req, res) => {
  const q = req.query.q || '';
  const results = searchBooks(q);
  res.json(results);
});

router.get('/:id', (req, res) => {
  const book = getBook(req.params.id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
});

// admin routes
router.post('/', authRequired, adminOnly, (req, res) => {
  const b = addBook(req.body);
  res.status(201).json(b);
});

router.put('/:id', authRequired, adminOnly, (req, res) => {
  const b = updateBook(req.params.id, req.body);
  if (!b) return res.status(404).json({ error: 'Not found' });
  res.json(b);
});

module.exports = router;
