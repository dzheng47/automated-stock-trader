// server/routes/portfolio.js
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import User from '../models/User.js';
import { getStockQuote } from './stock.js';

const router = express.Router();

router.get('/portfolio', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const data = await Promise.all(
      user.holdings.map(async ({ symbol, qty }) => {
        const quote = await getStockQuote(symbol);
        return {
          symbol,
          qty,
          currentPrice: quote.price,
          totalValue: qty * quote.price
        };
      })
    );
    res.json(data);
  } catch (err) {
    console.error('Portfolio error:', err);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
});

export default router;
