const request = require('supertest');
const app = require('../src/server');

describe('Portfolio API', () => {
  test('GET /api/profile returns profile data', async () => {
    const res = await request(app).get('/api/profile');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('name');
    expect(res.body).toHaveProperty('title');
  });

  test('GET /api/about returns about data', async () => {
    const res = await request(app).get('/api/about');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('bio');
    expect(res.body).toHaveProperty('email');
  });

  test('GET /api/skills returns skills array', async () => {
    const res = await request(app).get('/api/skills');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('level');
  });

  test('GET /api/projects returns projects array', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toHaveProperty('tech');
  });

  test('POST /api/contact with valid data returns success', async () => {
    const res = await request(app).post('/api/contact').send({
      name: 'Test User', email: 'test@example.com', message: 'Hello!'
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test('POST /api/contact with missing fields returns 400', async () => {
    const res = await request(app).post('/api/contact').send({ name: 'Test' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
