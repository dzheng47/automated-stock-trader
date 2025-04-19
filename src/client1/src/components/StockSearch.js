import React, { useState } from 'react';
import axios from 'axios';

function StockSearch() {
  const [symbol, setSymbol] = useState('');
  const [quote, setQuote] = useState(null);
  const [orderQty, setOrderQty] = useState('');
  const [message, setMessage] = useState('');

  // Fetch the stock quote from the server
  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.get(`/api/stock-quote?symbol=${symbol}`);
      setQuote(res.data);
    } catch (error) {
      setMessage('Error fetching stock quote.');
    }
  };

  // Submit a buy or sell order to the server
  const handleOrder = async (side) => {
    if (!orderQty || isNaN(orderQty) || orderQty <= 0) {
      setMessage('Please enter a valid order quantity.');
      return;
    }
    try {
      const orderData = {
        symbol: quote.symbol,
        qty: Number(orderQty),
        side: side
      };
      const res = await axios.post('/api/order', orderData);
      setMessage(`Order submitted: ${side} ${orderQty} shares of ${quote.symbol}.`);
    } catch (error) {
      setMessage('Error submitting order.');
    }
  };

  return (
    <div>
      <h2>Stock Search</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter stock symbol (e.g., AAPL)"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
        />
        <button type="submit">Search</button>
      </form>

      {quote && (
      <div>
        <h3>{quote.symbol} Quote</h3>
        {quote.isAfterHours ? (
          <p style={{ color: 'orange', fontWeight: 'bold' }}>Market is closed, last open-market price below:</p>
        ) : null}
        <p>Price: ${quote.price.toFixed(2)}</p>
        {quote.open && <p>Open: ${quote.open.toFixed(2)}</p>}
        {quote.high && <p>High: ${quote.high.toFixed(2)}</p>}
        {quote.low && <p>Low: ${quote.low.toFixed(2)}</p>}
        {quote.volume && <p>Volume: {quote.volume.toLocaleString()}</p>}
        <div style={{ marginTop: '1em' }}>
          <h4>Place Order</h4>
          <input
            type="number"
            placeholder="Order Quantity"
            value={orderQty}
            onChange={(e) => setOrderQty(e.target.value)}
          />
          <button className="order-button buy" onClick={() => handleOrder('buy')}>Buy</button>
          <button className="order-button sell" onClick={() => handleOrder('sell')}>Sell</button>
        </div>
      </div>
    )}

    {message && <p>{message}</p>}
    </div>
  );
}

export default StockSearch;
