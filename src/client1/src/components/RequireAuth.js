// client1/src/components/RequireAuth.js
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export default function RequireAuth({ children }) {
  const token = localStorage.getItem('token');
  const location = useLocation();

  if (!token) {
    // Redirect to /login, but preserve where we were trying to go.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
