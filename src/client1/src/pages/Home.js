// src/pages/Home.js
import React from 'react';
import StockSearch from '../components/StockSearch';

function Home() {
  return (
    <div className="home-container">
      <h2>Stock Search</h2>
      <StockSearch />
    </div>
  );
}

export default Home;

