// client1/src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>

      {token ? (
        <>
          <Link to="/dashboard" style={{ marginRight: '1rem' }}>
            Dashboard
          </Link>
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              color: 'blue',
              textDecoration: 'underline',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/signup" style={{ marginRight: '1rem' }}>Sign Up</Link>
          <Link to="/login">Login</Link>
        </>
      )}
    </nav>
  );
}
