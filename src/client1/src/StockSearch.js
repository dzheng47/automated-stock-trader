// StockSearch.js

import React, { useState } from 'react';

const StockSearch = () => {
  const [symbol, setSymbol] = useState('');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to handle the search
  const handleSearch = async () => {
    if (!symbol) return;
    setLoading(true);
    setError(null);
    setStockData(null);
    
    try {
      // Make a GET request to your server endpoint
      const response = await fetch(`/api/stock-quote?symbol=${encodeURIComponent(symbol)}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error fetching stock data');
      }
      const data = await response.json();
      setStockData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key for search input
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Stock Search</h1>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Enter stock symbol (e.g., AAPL)"
          value={symbol}
          onChange={e => setSymbol(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ padding: '8px', fontSize: '16px' }}
        />
        <button onClick={handleSearch} style={{ padding: '8px 12px', fontSize: '16px', marginLeft: '5px' }}>
          Search
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {stockData && (
        <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
          <h2>{stockData.symbol}</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><strong>Price:</strong> ${stockData.price}</li>
            <li><strong>Open:</strong> ${stockData.open}</li>
            <li><strong>High:</strong> ${stockData.high}</li>
            <li><strong>Low:</strong> ${stockData.low}</li>
            <li><strong>Volume:</strong> {stockData.volume}</li>
            <li><strong>Latest Trading Day:</strong> {stockData.latestTradingDay}</li>
            <li><strong>Previous Close:</strong> ${stockData.previousClose}</li>
            <li><strong>Change:</strong> {stockData.change}</li>
            <li><strong>Change Percent:</strong> {stockData.changePercent}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default StockSearch;
