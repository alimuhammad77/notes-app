const request = require('supertest');
const createApp = require('../src/app');
const app = createApp();

describe('Health check', () => {
  it('GET /health returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Notes API validation', () => {
  it('POST /api/notes without title returns 400', async () => {
    const res = await request(app).post('/api/notes').send({ content: 'no title' });
    expect(res.statusCode).toBe(400);
  });

  it('GET unknown route returns 404', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.statusCode).toBe(404);
  });
});
