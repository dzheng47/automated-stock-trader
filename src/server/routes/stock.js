// server/routes/stock.js
import express from 'express';
import axios from 'axios';
import { requireAuth } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

async function getStockQuote(symbol) {
  try {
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

// GET /api/stock-quote
router.get('/stock-quote', requireAuth, async (req, res) => {
  const symbol = req.query.symbol;
  if (!symbol) return res.status(400).json({ error: 'Stock symbol is required' });

  try {
    const quote = await getStockQuote(symbol);
    res.json(quote);
  } catch {
    res.status(500).json({ error: 'Failed to fetch stock quote' });
  }
});

// POST /api/order
router.post('/order', requireAuth, async (req, res) => {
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
    // 1) Update user’s holdings in MongoDB
    const user = await User.findById(req.user.id);
    const adjustment = side === 'buy' ? qty : -qty;
    const existing = user.holdings.find(h => h.symbol === symbol);
    if (existing) {
      existing.qty += adjustment;
    } else {
      user.holdings.push({ symbol, qty: adjustment });
    }
    await user.save();
    res.json(alpaca.data);
  } catch (err) {
    console.error('Order submission error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to submit order' });
  }
});

export { getStockQuote };
export default router;
