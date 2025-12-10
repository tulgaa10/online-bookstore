const express = require('express');
const { init } = require('./db');
const authRoutes = require('./routes/auth');
const booksRoutes = require('./routes/books');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

init();
const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/books', booksRoutes);
app.use('/cart', cartRoutes);
app.use('/orders', orderRoutes);

app.get('/', (req, res) => {
  res.json({ msg: 'Online Bookstore API' });
});

if (require.main === module) {
  app.listen(3000, () => console.log('Server on 3000'));
}

module.exports = app;
