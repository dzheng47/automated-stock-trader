// client1/src/App.js
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Navbar from './components/Navbar';
import StockSearch from './components/StockSearch';
import Signup from './pages/Signup';
import Login from './pages/Login';
import RequireAuth from './components/RequireAuth';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="page-content">
        <Routes>
          {/* Protected dashboard */}
          <Route 
            path="/"
            element={
              <RequireAuth>
                <StockSearch />
              </RequireAuth>
            }
          />
          
          <Route
            path="/dashboard"
            element={<RequireAuth><Dashboard /></RequireAuth>}
          />

          {/* Public */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login"  element={<Login  />} />

          {/* Catch‑all → if logged in go “/”, else “/login” */}
          <Route
            path="*"
            element={
              localStorage.getItem('token')
                ? <Navigate to="/" replace />
                : <Navigate to="/login" replace />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
