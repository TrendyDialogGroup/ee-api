const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('should return 200 OK with status: ok', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});

describe('GET /:username', () => {
  it('should return a list of public gists for octocat', async () => {
    const response = await request(app).get('/octocat');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should return 404 for non-existent user', async () => {
    const response = await request(app).get('/this_user_does_not_exist_123456');
    expect(response.statusCode).toBe(404);
  });
});
