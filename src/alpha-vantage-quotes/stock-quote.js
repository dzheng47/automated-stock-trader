import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Get API key from environment variables
const API_KEY = process.env.ALPHA_VANTAGE_API_KEY;

// Check if API key is available
if (!API_KEY) {
  console.error('Error: Alpha Vantage API key not found!');
  console.error('Please set the ALPHA_VANTAGE_API_KEY environment variable');
  process.exit(1);
}

/**
 * Fetches stock quote data for a given symbol
 * @param {string} symbol - The stock symbol to fetch (e.g., 'AAPL')
 * @returns {Promise<object>} - The quote data
 */
async function getStockQuote(symbol) {
  try {
    console.log(`Fetching data for ${symbol}...`);
    
    const response = await axios.get('https://www.alphavantage.co/query', {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: symbol,
        apikey: API_KEY
      }
    });
    
    const data = response.data;
    
    // Check if we got valid data
    if (data['Error Message']) {
      throw new Error(data['Error Message']);
    }
    
    if (data['Note'] && data['Note'].includes('API call frequency')) {
      throw new Error('API rate limit reached. Please try again later.');
    }
    
    const quote = data['Global Quote'];
    
    // Check if we have quote data
    if (!quote || Object.keys(quote).length === 0) {
      throw new Error(`No data found for symbol: ${symbol}`);
    }
    
    return {
      symbol: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: quote['10. change percent'].replace('%', ''),
      volume: parseInt(quote['06. volume']),
      latestTradingDay: quote['07. latest trading day'],
      previousClose: parseFloat(quote['08. previous close']),
      open: parseFloat(quote['02. open']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low'])
    };
    
  } catch (error) {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error(`Error fetching data for ${symbol}: ${error.response.status} - ${error.response.statusText}`);
    } else if (error.request) {
      // The request was made but no response was received
      console.error(`Error fetching data for ${symbol}: No response received`);
    } else {
      // Something happened in setting up the request that triggered an Error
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
  
  // Format price with color based on change
  const priceColor = quote.change >= 0 ? '\x1b[32m' : '\x1b[31m'; // Green or Red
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
  
  console.log('Alpha Vantage Stock Quote Getter');
  console.log('--------------------------------');
  
  for (const symbol of symbols) {
    const quote = await getStockQuote(symbol);
    if (quote) {
      displayQuote(quote);
    }
    
    // Add a small delay between requests to avoid hitting rate limits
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