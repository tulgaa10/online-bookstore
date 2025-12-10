// src/routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail } = require('../models');
const { SECRET } = require('../middleware/auth');
const router = express.Router();

router.post('/signup', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'name,email,password required' });
  const existing = getUserByEmail(email);
  if (existing) return res.status(400).json({ error: 'Email exists' });
  const password_hash = await bcrypt.hash(password, 10);
  const user = createUser({ name, email, password_hash, role });
  return res.status(201).json(user);
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body;
  const user = getUserByEmail(email);
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '2h' });
  return res.json({ token });
});

module.exports = router;
