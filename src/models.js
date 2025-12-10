const { db } = require('./db');
const { v4: uuidv4 } = require('uuid');

function createUser({ id = uuidv4(), name, email, password_hash, role = 'customer' }) {
  db.prepare(`INSERT INTO users (id,name,email,password_hash,role) VALUES (?,?,?,?,?)`)
    .run(id, name, email, password_hash, role);
  return { id, name, email, role };
}

function getUserByEmail(email) {
  return db.prepare(`SELECT * FROM users WHERE email = ?`).get(email);
}

function getUserById(id) {
  return db.prepare(`SELECT id,name,email,role FROM users WHERE id = ?`).get(id);
}

function addBook({ id = uuidv4(), title, author, genre, price, stock }) {
  db.prepare(`INSERT INTO books (id,title,author,genre,price,stock) VALUES (?,?,?,?,?,?)`)
    .run(id, title, author, genre, price, stock);
  return getBook(id);
}

function searchBooks(q) {
  const term = `%${q}%`;
  return db.prepare(
    `SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR genre LIKE ?`
  ).all(term, term, term);
}

function getBook(id) {
  return db.prepare(`SELECT * FROM books WHERE id = ?`).get(id);
}

function updateBook(id, fields) {
  const book = getBook(id);
  if (!book) return null;
  const newBook = { ...book, ...fields };
  db.prepare(
    `UPDATE books SET title=?,author=?,genre=?,price=?,stock=? WHERE id=?`
  ).run(
    newBook.title, newBook.author, newBook.genre,
    newBook.price, newBook.stock, id
  );
  return getBook(id);
}

function upsertCart(userId, bookId, qty) {
  const exists = db.prepare(
    `SELECT qty FROM carts WHERE user_id=? AND book_id=?`
  ).get(userId, bookId);

  if (exists) {
    db.prepare(
      `UPDATE carts SET qty=? WHERE user_id=? AND book_id=?`
    ).run(qty, userId, bookId);
  } else {
    db.prepare(
      `INSERT INTO carts (user_id, book_id, qty) VALUES (?,?,?)`
    ).run(userId, bookId, qty);
  }
}

function getCart(userId) {
  return db.prepare(
    `SELECT c.book_id, c.qty, b.title, b.price
     FROM carts c
     JOIN books b ON c.book_id = b.id
     WHERE c.user_id = ?`
  ).all(userId);
}

function clearCart(userId) {
  db.prepare(`DELETE FROM carts WHERE user_id=?`).run(userId);
}

function createOrder({ user_id, items, total }) {
  const id = uuidv4();
  const created_at = new Date().toISOString();
  db.prepare(
    `INSERT INTO orders (id,user_id,items,total,status,created_at)
     VALUES (?,?,?,?,?,?)`
  ).run(id, user_id, JSON.stringify(items), total, 'Pending', created_at);
  return db.prepare(`SELECT * FROM orders WHERE id=?`).get(id);
}

function updateOrderStatus(id, status) {
  db.prepare(`UPDATE orders SET status=? WHERE id=?`).run(status, id);
  return db.prepare(`SELECT * FROM orders WHERE id=?`).get(id);
}

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  addBook,
  searchBooks,
  getBook,
  updateBook,
  upsertCart,
  getCart,
  clearCart,
  createOrder,
  updateOrderStatus
};
