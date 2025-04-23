import Alpaca from '@alpacahq/alpaca-trade-api';
import dotenv from 'dotenv';

dotenv.config();

const alpaca = new Alpaca({
  keyId: process.env.ALPACA_API_KEY_ID,
  secretKey: process.env.ALPACA_API_SECRET_KEY,
  paper: true,                // paper trading mode
  usePolygon: false
});

const SYMBOLS = process.env.SYMBOLS.split(',');
const INTERVAL = Number(process.env.INTERVAL) * 1000; // ms

// Example strategy: if price > threshold, sell; if < threshold, buy
async function runStrategy() {
  console.log(new Date().toISOString(), 'Running strategy...');
  for (let symbol of SYMBOLS) {
    try {
      // Fetch the latest 1‑day bar
      const bars = await alpaca.getBars('1Day', symbol, { limit: 2 });
      if (bars[symbol].length < 2) continue;
      const prevClose = bars[symbol][0].c;
      const latest    = bars[symbol][1].c;

      // Simple threshold: buy if down 1%, sell if up 1%
      const changePct = (latest - prevClose) / prevClose * 100;
      if (changePct <= -1) {
        console.log(`Buying ${symbol} at ${latest} (${changePct.toFixed(2)}%)`);
        await alpaca.createOrder({ symbol, qty: 1, side: 'buy', type: 'market', time_in_force: 'day' });
      } else if (changePct >= 1) {
        console.log(`Selling ${symbol} at ${latest} (+${changePct.toFixed(2)}%)`);
        await alpaca.createOrder({ symbol, qty: 1, side: 'sell', type: 'market', time_in_force: 'day' });
      } else {
        console.log(`${symbol}: change ${changePct.toFixed(2)}% — no action`);
      }
    } catch (e) {
      console.error(`Error processing ${symbol}:`, e.message);
    }
  }
}

// Kick off immediately, then every INTERVAL
runStrategy();
setInterval(runStrategy, INTERVAL);
