const request = require('supertest');
const app = require('../src/app');

describe('Auth API', () => {
  it('returns validation error for empty registration', async () => {
    const response = await request(app).post('/api/auth/register').send({});
    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Validation failed');
  });
});
