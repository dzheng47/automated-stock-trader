import server from '../server.js';
import mongoose from 'mongoose';
import supertest from 'supertest';

const request = supertest('http://localhost:8038');

describe('Server startup and endpoint tests', () => {
  afterAll(async () => {
    await mongoose.connection.close();  // ✅ close MongoDB connection
    server.close();                     // ✅ close Express server
  });

  test('should respond to the base route (or 404 if not defined)', async () => {
    const res = await request.get('/');
    expect([200, 404]).toContain(res.status);
  });
});


