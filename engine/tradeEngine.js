// engine/tradeEngine.js
import Alpaca from '@alpacahq/alpaca-trade-api';
import dotenv from 'dotenv';

dotenv.config();

// 1) Create the Alpaca client (default export)
const alpaca = new Alpaca({
  keyId:     process.env.ALPACA_API_KEY_ID,
  secretKey: process.env.ALPACA_API_SECRET_KEY,
  paper:     true,
  rate_limit: true
});

// 2) Read symbols & interval from .env
const SYMBOLS = (process.env.SYMBOLS || '')
  .split(',')
  .map(s => s.trim().toUpperCase())
  .filter(Boolean);

const INTERVAL_MS = (Number(process.env.INTERVAL) || 60) * 1000;

// 3) Fetch the last two daily bars (or return empty on error)
async function fetchLastTwoBars(symbol) {
  try {
    const timeframe = alpaca.newTimeframe(1, alpaca.timeframeUnit.Day);
    const bars = [];

    for await (const bar of alpaca.getBarsV2(
      [symbol],
      { timeframe, limit: 2 },
      { adjustment: 'raw' }
    )) {
      if (bar.Symbol === symbol) bars.push(bar);
    }

    // Sort chronologically
    bars.sort((a, b) => new Date(a.Timestamp) - new Date(b.Timestamp));
    return bars;
  } catch (err) {
    // Only log if it's a real HTTP error
    if (err.response?.data) {
      console.error(`fetchLastTwoBars(${symbol}) HTTP error:`, err.response.data);
    }
    return []; // signal “no data”
  }
}

// 4) Fallback: get the latest quote if bars are empty
async function fetchLatestQuote(symbol) {
  try {
    const q = await alpaca.getLatestQuote(symbol);
    const price = q.AskPrice || q.BidPrice || q.LastPrice;
    return { timestamp: q.Timestamp, price };
  } catch (err) {
    if (err.response?.data) {
      console.error(`fetchLatestQuote(${symbol}) HTTP error:`, err.response.data);
    }
    return null;
  }
}

// 5) The core strategy loop
async function runStrategy() {
  console.log(new Date().toISOString(), 'Running strategy…');

  for (const symbol of SYMBOLS) {
    try {
      const bars = await fetchLastTwoBars(symbol);

      if (bars.length >= 2) {
        // We have two bars; compute change%
        const [prev, latest] = bars;
        const pct = ((latest.ClosePrice - prev.ClosePrice) / prev.ClosePrice) * 100;

        if (pct <= -1) {
          console.log(`→ BUY  ${symbol} @ ${latest.ClosePrice.toFixed(2)} (${pct.toFixed(2)}%)`);
          await alpaca.createOrder({ symbol, qty: 1, side: 'buy', type: 'market', time_in_force: 'day' });
        } else if (pct >= 1) {
          console.log(`→ SELL ${symbol} @ ${latest.ClosePrice.toFixed(2)} (+${pct.toFixed(2)}%)`);
          await alpaca.createOrder({ symbol, qty: 1, side: 'sell', type: 'market', time_in_force: 'day' });
        } else {
          console.log(`— ${symbol}: no action (${pct.toFixed(2)}%)`);
        }
      } else {
        // No bars → try quote
        const quote = await fetchLatestQuote(symbol);
        if (quote) {
          console.log(`— ${symbol}: only quote available @ ${quote.price.toFixed(2)}`);
        } else {
          console.log(`— ${symbol}: no data available, skipping`);
        }
      }
    } catch (err) {
      // Unexpected exceptions
      console.error(`Unexpected error for ${symbol}:`, err.message || err);
    }
  }
}

// 6) Start now and repeat on interval
runStrategy();
setInterval(runStrategy, INTERVAL_MS);
