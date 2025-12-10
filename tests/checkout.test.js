const request = require('supertest');
const app = require('../src/server');
const { init } = require('../src/db');
const { addBook } = require('../src/models');

let token;

beforeAll(async () => {
  init();
  addBook({ title: 'Алгоритм сурах', author: 'Бат', genre: 'CS', price: 10, stock: 5 });

  await request(app).post('/auth/signup').send({ name: 'Bob', email: 'bob@test', password: 'pw' });
  const res = await request(app).post('/auth/signin').send({ email: 'bob@test', password: 'pw' });
  token = res.body.token;
});

test('checkout creates order', async () => {
  const books = await request(app).get('/books/search').query({ q: 'Алгоритм' });
  const id = books.body[0].id;

  await request(app)
    .post('/cart/add')
    .set('Authorization', `Bearer ${token}`)
    .send({ bookId: id, qty: 2 });

  const checkout = await request(app)
    .post('/orders/checkout')
    .set('Authorization', `Bearer ${token}`)
    .send({});

  expect(checkout.statusCode).toBe(200);
  expect(checkout.body.status).toBe('Pending');
});
