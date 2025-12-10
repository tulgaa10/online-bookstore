// src/db.js
const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(process.env.SQLITE_FILE || ':memory:'); // use file path in prod

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT,
      email TEXT UNIQUE,
      password_hash TEXT,
      role TEXT DEFAULT 'customer'
    );
    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      title TEXT,
      author TEXT,
      genre TEXT,
      price REAL,
      stock INTEGER
    );
    CREATE TABLE IF NOT EXISTS carts (
      user_id TEXT,
      book_id TEXT,
      qty INTEGER,
      PRIMARY KEY (user_id, book_id)
    );
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      items TEXT, -- JSON string
      total REAL,
      status TEXT,
      created_at TEXT
    );
  `);
}

module.exports = { db, init };
