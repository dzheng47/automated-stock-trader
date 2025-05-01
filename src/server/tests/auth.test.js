import mongoose from 'mongoose';
import supertest from 'supertest';
import User from '../models/User.js';
import server from '../server.js'; // your server that runs app.listen()
import app from '../app.js';       // needed to access your route handlers directly

const request = supertest(app); // use app, not the server for route testing

describe('Auth Routes', () => {
  afterAll(async () => {
    await User.deleteOne({ username: 'jestuser' });
    await mongoose.connection.close();
    server.close();
  });

  const testUser = {
    username: 'jestuser',
    email: 'jestuser@test.com',
    password: 'testpassword'
  };

  test('should sign up a new user', async () => {
    const res = await request.post('/api/users/signup').send(testUser);
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User created successfully');
  });

  test('should log in and return a token', async () => {
    const res = await request.post('/api/users/login').send(testUser);
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
