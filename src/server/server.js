import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import axios from 'axios';
import cors from 'cors';
import userRoutes from './routes/user.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));


// Mount user auth routes
app.use('/api/users', userRoutes);

/**
 * Fetch stock quote data from Alpaca
 * using the latest two daily bars.
 */
async function getStockQuote(symbol) {
  try {
    // Try to get the most recent daily bars
    const response = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/bars`, {
      params: {
        timeframe: '1Day',
        limit: 2,
        feed: 'iex'
      },
      headers: {
        'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
        'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY
      }
    });

    const data = response.data;

    if (Array.isArray(data.bars) && data.bars.length > 0) {
      let previousBar, latestBar;
      if (data.bars.length >= 2) {
        previousBar = data.bars[0];
        latestBar = data.bars[1];
      } else {
        previousBar = data.bars[0];
        latestBar = data.bars[0];
      }
      const change = latestBar.c - previousBar.c;
      const changePercent = previousBar.c !== 0 ? (change / previousBar.c * 100).toFixed(2) : 'N/A';

      return {
        symbol,
        price: latestBar.c,
        change,
        changePercent,
        volume: latestBar.v,
        latestTradingDay: latestBar.t,
        previousClose: previousBar.c,
        open: latestBar.o,
        high: latestBar.h,
        low: latestBar.l,
        source: 'bars',
        isAfterHours: true // It's after market hours
      };
    }

    // If no bar data, fallback to latest quote
    const quoteResponse = await axios.get(`https://data.alpaca.markets/v2/stocks/${symbol}/quotes/latest`, {
      params: {
        feed: 'iex'
      },
      headers: {
        'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
        'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY
      }
    });

    const quoteData = quoteResponse.data;

    return {
      symbol,
      price: quoteData.quote.ap, // ask price
      change: null,
      changePercent: null,
      volume: null,
      latestTradingDay: quoteData.quote.t,
      previousClose: null,
      open: null,
      high: null,
      low: null,
      source: 'quote',
      isAfterHours: true // It's after market hours
    };
  } catch (error) {
    console.error('Error in getStockQuote:', error.response?.data || error.message);
    throw error;
  }
}


// GET endpoint for fetching a stock quote
app.get('/api/stock-quote', async (req, res) => {
  const symbol = req.query.symbol;
  if (!symbol) {
    return res.status(400).json({ error: 'Stock symbol is required' });
  }
  try {
    const quote = await getStockQuote(symbol);
    res.json(quote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stock quote' });
  }
});

// POST endpoint for submitting an order to Alpaca
app.post('/api/order', async (req, res) => {
  const { symbol, qty, side } = req.body;
  if (!symbol || !qty || !side) {
    return res.status(400).json({ error: 'Missing order parameters' });
  }
  const order = {
    symbol,
    qty,
    side,
    type: 'market',
    time_in_force: 'day'
  };
  try {
    const alpacaResponse = await axios.post('https://paper-api.alpaca.markets/v2/orders', order, {
      headers: {
        'APCA-API-KEY-ID': process.env.ALPACA_API_KEY_ID,
        'APCA-API-SECRET-KEY': process.env.ALPACA_API_SECRET_KEY,
      }
    });
    res.json(alpacaResponse.data);
  } catch (error) {
    console.error('Order submission error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to submit order' });
  }
});

// Start the server on port 8038
const PORT = process.env.PORT || 8038;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
