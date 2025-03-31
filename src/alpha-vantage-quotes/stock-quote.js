import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Get Alpaca API keys from environment variables
const API_KEY_ID = process.env.ALPACA_API_KEY_ID;
const API_SECRET_KEY = process.env.ALPACA_API_SECRET_KEY;

if (!API_KEY_ID || !API_SECRET_KEY) {
  console.error('Error: Alpaca API keys not found!');
  console.error('Please set the ALPACA_API_KEY_ID and ALPACA_API_SECRET_KEY environment variables');
  process.exit(1);
}

// Base URL for Alpaca Market Data (using the free paper trading endpoint)
const BASE_URL = 'https://data.alpaca.markets/v2/stocks';

/**
 * Fetches the latest daily bar data for a given stock symbol
 * and computes quote details using the latest two bars.
 * @param {string} symbol - The stock symbol to fetch (e.g., 'AAPL')
 * @returns {Promise<object>} - The computed quote data
 */
async function getStockQuote(symbol) {
  try {
    console.log(`Fetching data for ${symbol}...`);

    // Request the latest two daily bars to compare previous and current data
    const response = await axios.get(`${BASE_URL}/${symbol}/bars`, {
      params: {
        timeframe: '1Day',
        limit: 2
      },
      headers: {
        'APCA-API-KEY-ID': API_KEY_ID,
        'APCA-API-SECRET-KEY': API_SECRET_KEY
      }
    });

    const data = response.data;

    if (!data.bars || data.bars.length === 0) {
      throw new Error(`No bar data found for symbol: ${symbol}`);
    }

    // Assume bars are returned in chronological order (oldest first)
    let previousBar, latestBar;
    if (data.bars.length >= 2) {
      previousBar = data.bars[0];
      latestBar = data.bars[1];
    } else {
      // If only one bar is returned, we use it for both previous and current (change = 0)
      previousBar = data.bars[0];
      latestBar = data.bars[0];
    }

    const change = latestBar.c - previousBar.c;
    const changePercent = previousBar.c !== 0 ? (change / previousBar.c * 100).toFixed(2) : 'N/A';

    return {
      symbol: symbol,
      price: latestBar.c,
      change: change,
      changePercent: changePercent,
      volume: latestBar.v,
      latestTradingDay: latestBar.t,
      previousClose: previousBar.c,
      open: latestBar.o,
      high: latestBar.h,
      low: latestBar.l
    };
  } catch (error) {
    if (error.response) {
      console.error(`Error fetching data for ${symbol}: ${error.response.status} - ${error.response.statusText}`);
    } else if (error.request) {
      console.error(`Error fetching data for ${symbol}: No response received`);
    } else {
      console.error(`Error fetching data for ${symbol}: ${error.message}`);
    }
    return null;
  }
}

/**
 * Displays stock quote information in a formatted way
 * @param {object} quote - The stock quote data
 */
function displayQuote(quote) {
  if (!quote) return;

  console.log('\n' + '='.repeat(50));
  console.log(`${quote.symbol} - ${quote.latestTradingDay}`);
  console.log('='.repeat(50));

  // Format price with color based on change (green for positive, red for negative)
  const priceColor = quote.change >= 0 ? '\x1b[32m' : '\x1b[31m';
  const resetColor = '\x1b[0m';

  console.log(`Price: ${priceColor}$${quote.price.toFixed(2)}${resetColor}`);
  console.log(`Change: ${priceColor}${quote.change >= 0 ? '+' : ''}${quote.change.toFixed(2)} (${quote.changePercent}%)${resetColor}`);
  console.log(`Previous Close: $${quote.previousClose.toFixed(2)}`);
  console.log(`Open: $${quote.open.toFixed(2)}`);
  console.log(`Day Range: $${quote.low.toFixed(2)} - $${quote.high.toFixed(2)}`);
  console.log(`Volume: ${quote.volume.toLocaleString()}`);
}

/**
 * Main function to fetch and display quotes for multiple symbols
 */
async function main() {
  // List of stock symbols to fetch
  const symbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];

  console.log('Alpaca Stock Quote Getter (Paper Trading)');
  console.log('-----------------------------------------');

  for (const symbol of symbols) {
    const quote = await getStockQuote(symbol);
    if (quote) {
      displayQuote(quote);
    }

    // Small delay between requests to avoid hitting rate limits
    if (symbols.indexOf(symbol) < symbols.length - 1) {
      console.log('\nWaiting before next request to avoid rate limits...');
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }

  console.log('\nAll quotes fetched successfully!');
}

// Run the main function
main().catch(error => {
  console.error('Unhandled error:', error);
  process.exit(1);
});
