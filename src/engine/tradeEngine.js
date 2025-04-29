// engine/tradeEngine.js
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const DATA_BASE = 'https://data.alpaca.markets/v2/stocks';
const ORDER_BASE = 'https://paper-api.alpaca.markets/v2/orders';
const KEY_ID = process.env.ALPACA_API_KEY_ID;
const SECRET = process.env.ALPACA_API_SECRET_KEY;

const SYMBOLS = (process.env.SYMBOLS || '')
  .split(',')
  .map(s => s.trim().toUpperCase())
  .filter(Boolean);

const INTERVAL_MS = (Number(process.env.INTERVAL) || 60) * 1000;

// 1) Fetch the last two 1-minute bars for a symbol
async function fetchLastTwoMinBars(symbol) {
  try {
    const res = await axios.get(`${DATA_BASE}/${symbol}/bars`, {
      params: { timeframe: '1Min', limit: 2, feed: 'iex' },
      headers: {
        'APCA-API-KEY-ID': KEY_ID,
        'APCA-API-SECRET-KEY': SECRET
      }
    });
    return Array.isArray(res.data.bars) ? res.data.bars : [];
  } catch (err) {
    console.error(`fetchLastTwoMinBars(${symbol}) error:`, err.response?.data || err.message);
    return [];
  }
}

// 2) Place a market order for 1 share
async function placeOrder(symbol, side) {
  try {
    await axios.post(ORDER_BASE, {
      symbol,
      qty: 1,
      side,
      type: 'market',
      time_in_force: 'day'
    }, {
      headers: {
        'APCA-API-KEY-ID': KEY_ID,
        'APCA-API-SECRET-KEY': SECRET
      }
    });
    console.log(`✅ Order placed: ${side.toUpperCase()} ${symbol}`);
  } catch (err) {
    console.error(`placeOrder(${symbol},${side}) error:`, err.response?.data || err.message);
  }
}

// 3) Your strategy: compare two 1-min closes
async function runStrategy() {
  console.log(new Date().toISOString(), 'Running 1-min strategy…');

  for (const symbol of SYMBOLS) {
    const bars = await fetchLastTwoMinBars(symbol);

    if (bars.length < 2) {
      console.log(`${symbol}: only ${bars.length} bar(s), skipping`);
      continue;
    }

    const [prev, latest] = bars;
    const prevClose = prev.c;
    const latestClose = latest.c;
    const pctChange = ((latestClose - prevClose) / prevClose) * 100;

    if (latestClose > prevClose) {
      console.log(`→ BUY  ${symbol} @ $${latestClose.toFixed(2)} (+${pctChange.toFixed(2)}%)`);
      await placeOrder(symbol, 'buy');
    } else if (latestClose < prevClose) {
      console.log(`→ SELL ${symbol} @ $${latestClose.toFixed(2)} (${pctChange.toFixed(2)}%)`);
      await placeOrder(symbol, 'sell');
    } else {
      console.log(`— ${symbol}: unchanged @ $${latestClose.toFixed(2)}`);
    }
  }
}

// 4) Kick off now, then every INTERVAL_MS
runStrategy();
setInterval(runStrategy, INTERVAL_MS);
