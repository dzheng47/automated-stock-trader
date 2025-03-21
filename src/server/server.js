// server.js

// Load environment variables from .env
require('dotenv').config();

const express = require('express');
const axios = require('axios');
const mongoose = require('mongoose');  // <-- Added Mongoose
const app = express();

const PORT = process.env.PORT || 8038;

// Ensure required API keys exist
if (!process.env.ALPHA_VANTAGE_API_KEY) {
  console.error('Error: ALPHA_VANTAGE_API_KEY not found in environment variables.');
  process.exit(1);
}
const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY;

if (!process.env.MONGODB_URI) {
  console.error('Error: MONGODB_URI not found in environment variables.');
  process.exit(1);
}

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((error) => {
  console.error('MongoDB connection error:', error);
  process.exit(1);
});

// Middleware to parse JSON bodies
app.use(express.json());

// A basic route to confirm the server is running
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// New endpoint for fetching stock quote data
app.get('/api/stock-quote', async (req, res) => {
  const symbol = req.query.symbol;
  if (!symbol) {
    return res.status(400).json({ error: 'Missing required query parameter: symbol' });
  }
  
  try {
    // Call Alpha Vantage API for the GLOBAL_QUOTE function
    const response = await axios.get('https://www.alphavantage.co/query', {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: symbol,
        apikey: ALPHA_VANTAGE_API_KEY
      }
    });
    
    const data = response.data;
    
    // Check for errors from the API response
    if (data['Error Message']) {
      return res.status(400).json({ error: data['Error Message'] });
    }
    if (data['Note'] && data['Note'].includes('API call frequency')) {
      return res.status(429).json({ error: 'API rate limit reached. Please try again later.' });
    }
    
    const quote = data['Global Quote'];
    if (!quote || Object.keys(quote).length === 0) {
      return res.status(404).json({ error: `No data found for symbol: ${symbol}` });
    }
    
    // Format and return the quote data
    const result = {
      symbol: quote['01. symbol'],
      open: parseFloat(quote['02. open']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      price: parseFloat(quote['05. price']),
      volume: parseInt(quote['06. volume']),
      latestTradingDay: quote['07. latest trading day'],
      previousClose: parseFloat(quote['08. previous close']),
      change: parseFloat(quote['09. change']),
      changePercent: quote['10. change percent']
    };
    
    res.json(result);
    
  } catch (error) {
    console.error(`Error fetching data for ${symbol}:`, error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
