// client1/src/components/StockSearch.js
import React, { useState } from 'react';
import api from '../api';

export default function StockSearch() {
  const [symbol, setSymbol]     = useState('');
  const [quote, setQuote]       = useState(null);
  const [orderQty, setOrderQty] = useState('');
  const [message, setMessage]   = useState('');
  const [error, setError]       = useState('');

  const handleSearch = async e => {
    e.preventDefault();
    setError(''); 
    setMessage('');
    try {
      const res = await api.get('/stock-quote', { params: { symbol } });
      setQuote(res.data);
    } catch (err) {
      console.error('Fetch quote error:', err.response?.data || err.message);
      setError('Error fetching stock quote.');
    }
  };

  const handleOrder = async side => {
    if (!quote) return setError('Search a symbol first.');
    if (!orderQty || isNaN(orderQty) || orderQty <= 0) {
      return setError('Enter a valid quantity.');
    }
    setError('');
    try {
      await api.post('/order', {
        symbol: quote.symbol,
        qty: Number(orderQty),
        side
      });
      setMessage(`${side.toUpperCase()} order placed!`);
    } catch (err) {
      console.error('Order error:', err.response?.data || err.message);
      setError('Error submitting order.');
    }
  };

  return (
    <div className="home-container">
      <h2>Stock Search</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={symbol}
          onChange={e => setSymbol(e.target.value.toUpperCase())}
          placeholder="Symbol (e.g. AAPL)"
          required
        />
        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {quote && (
        <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
          <h3>{quote.symbol} Quote</h3>
          <p>Price: ${quote.price.toFixed(2)}</p>
          <p>Open: ${quote.open?.toFixed(2) ?? 'N/A'}</p>
          <p>High: ${quote.high?.toFixed(2) ?? 'N/A'}</p>
          <p>Low: ${quote.low?.toFixed(2) ?? 'N/A'}</p>
          <p>Volume: {quote.volume?.toLocaleString() ?? 'N/A'}</p>

          <h4 style={{ marginTop: '1rem' }}>Place Order</h4>
          <div className="form-group" style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="number"
              placeholder="Qty"
              value={orderQty}
              onChange={e => setOrderQty(e.target.value)}
              required
            />
            <button
              type="button"
              className="order-button buy"
              onClick={() => handleOrder('buy')}
            >
              Buy
            </button>
            <button
              type="button"
              className="order-button sell"
              onClick={() => handleOrder('sell')}
            >
              Sell
            </button>
          </div>
        </div>
      )}

      {message && <p style={{ color: 'green' }}>{message}</p>}
    </div>
  );
}
