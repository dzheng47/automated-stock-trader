// server/server.js
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import axios from 'axios';
import cors from 'cors';

import userRoutes from './routes/user.js';
import { requireAuth } from './middleware/auth.js';

dotenv.config();

const app = express();

// CORS configuration
const corsOptions = {
  origin: ['http://localhost:3000', 'http://client:3000'], // Allow specific origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],  // Allow all necessary methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
  credentials: true, // Allow credentials (cookies, etc.)
};

// Use CORS middleware
app.use(cors(corsOptions));

// Handle preflight requests explicitly (needed when clients send non-simple requests)
app.options('*', cors(corsOptions));  // This is the important part

app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Mount auth routes (signup & login)
app.use('/api/users', userRoutes);

/**
 * Fetch stock quote data from Alpaca
 * using the latest two daily bars (or fallback to latest quote).
 */
async function getStockQuote(symbol) {
  try {
    // Daily bars endpoint
    const resp = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/bars`, {
      params: { timeframe: '1Day', limit: 2, feed: 'iex' },
      headers: {
        'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
        'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY
      }
    });

    const data = resp.data;
    if (Array.isArray(data.bars) && data.bars.length > 0) {
      const [prev, latest] = data.bars.length > 1
        ? [data.bars[0], data.bars[1]]
        : [data.bars[0], data.bars[0]];

      const change = latest.c - prev.c;
      const changePercent = prev.c !== 0
        ? ((change / prev.c) * 100).toFixed(2)
        : 'N/A';

      return {
        symbol,
        price: latest.c,
        change,
        changePercent,
        volume: latest.v,
        latestTradingDay: latest.t,
        previousClose: prev.c,
        open: latest.o,
        high: latest.h,
        low: latest.l,
        source: 'bars',
        isAfterHours: false
      };
    }

    // Fallback to latest quote if no bars
    const qr = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/quotes/latest`, {
      params: { feed: 'iex' },
      headers: {
        'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
        'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY
      }
    });

    const q = qr.data.quote;
    return {
      symbol,
      price: q.ap,
      change: null,
      changePercent: null,
      volume: null,
      latestTradingDay: q.t,
      previousClose: null,
      open: null,
      high: null,
      low: null,
      source: 'quote',
      isAfterHours: true
    };
  } catch (err) {
    console.error('Error in getStockQuote:', err.response?.data || err.message);
    throw err;
  }
}

// PROTECTED: get quote
app.get('/api/stock-quote', requireAuth, async (req, res) => {
  const symbol = req.query.symbol;
  if (!symbol) {
    return res.status(400).json({ error: 'Stock symbol is required' });
  }
  try {
    const quote = await getStockQuote(symbol);
    res.json(quote);
  } catch {
    res.status(500).json({ error: 'Failed to fetch stock quote' });
  }
});

// PROTECTED: place order
app.post('/api/order', requireAuth, async (req, res) => {
  const { symbol, qty, side } = req.body;
  if (!symbol || !qty || !side) {
    return res.status(400).json({ error: 'Missing order parameters' });
  }
  try {
    const order = { symbol, qty, side, type: 'market', time_in_force: 'day' };
    const alpaca = await axios.post(
      'https://paper-api.alpaca.markets/v2/orders',
      order,
      {
        headers: {
          'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
          'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY
        }
      }
    );
    res.json(alpaca.data);
  } catch (err) {
    console.error('Order submission error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to submit order' });
  }
});

// Start server
const PORT = process.env.PORT || 8038;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
