import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    api.get('/portfolio')
      .then(res => setHoldings(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Your Portfolio</h2>
      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Shares</th>
            <th>Price</th>
            <th>Total Value</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map(h => (
            <tr key={h.symbol}>
              <td>{h.symbol}</td>
              <td>{h.qty}</td>
              <td>${h.currentPrice.toFixed(2)}</td>
              <td>${(h.totalValue).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
