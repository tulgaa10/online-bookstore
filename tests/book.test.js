const request = require('supertest');
const app = require('../src/server');
const { init } = require('../src/db');
const { addBook } = require('../src/models');

beforeAll(() => {
  init();
  addBook({ title: 'Алгоритм сурах', author: 'Бат', genre: 'CS', price: 10, stock: 5 });
});

test('search returns seeded books', async () => {
  const res = await request(app).get('/books/search').query({ q: 'Алгоритм' });
  expect(res.statusCode).toBe(200);
  expect(res.body.length).toBeGreaterThan(0);
});
