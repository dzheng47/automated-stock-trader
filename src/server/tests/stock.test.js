import request from 'supertest';
import mongoose from 'mongoose';
import nock from 'nock'; // Import nock
import app from '../app.js';
import server from '../server.js';

describe('Stock Routes Tests', () => {
  let token;

  beforeAll(async () => {
    // Mock Alpaca API responses
    nock('https://data.alpaca.markets')
      .get('/v2/stocks/AAPL/bars')
      .query({ timeframe: '1Day', limit: 2, feed: 'iex' })
      .reply(200, {
        bars: [
          { c: 170, o: 169, h: 171, l: 168, v: 1000, t: '2024-01-01' },
          { c: 175, o: 174, h: 176, l: 173, v: 1200, t: '2024-01-02' }
        ]
      });

    nock('https://paper-api.alpaca.markets')
      .post('/v2/orders')
      .reply(200, {
        id: 'mock-order-123',
        symbol: 'GME',
        qty: '1',
        side: 'buy',
        status: 'filled'
      });

    const loginRes = await request(app)
      .post('/api/users/login')
      .send({ email: 'test123@example.com', password: 'password123' });
    token = loginRes.body.token;
  });

  afterAll(async () => {
    nock.cleanAll(); // Clean all nock mocks
    await mongoose.connection.close();
    server.close();
  });

  it('should get stock details for AAPL', async () => {
    const res = await request(app)
      .get('/api/stock-quote?symbol=AAPL')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      symbol: 'AAPL',
      price: 175,
      change: 5,
      changePercent: '2.94',
      volume: 1200,
      latestTradingDay: '2024-01-02',
      previousClose: 170,
      open: 174,
      high: 176,
      low: 173,
      source: 'bars',
      isAfterHours: false
    });
  });

  it('should place an order for stock', async () => {
    const res = await request(app)
      .post('/api/order')
      .set('Authorization', `Bearer ${token}`)
      .send({ symbol: 'GME', qty: 1, side: 'buy' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: 'mock-order-123',
      symbol: 'GME',
      qty: '1',
      side: 'buy',
      status: 'filled'
    });
  });
});