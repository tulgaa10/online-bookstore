const request = require('supertest');
const app = require('../src/server');
const { init } = require('../src/db');

beforeAll(() => {
  init();
});

test('signup and signin', async () => {
  const user = { name: 'Tuser', email: 'tuser@mail.test', password: 'pass123' };

  let res = await request(app).post('/auth/signup').send(user);
  expect(res.statusCode).toBe(201);

  res = await request(app).post('/auth/signin').send({
    email: user.email,
    password: user.password
  });

  expect(res.statusCode).toBe(200);
  expect(res.body.token).toBeDefined();
});
