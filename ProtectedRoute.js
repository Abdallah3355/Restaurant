import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // You can return a spinner here
    return <div>Loading...</div>;
  }

  if (!user) {
    // Redirect to login and keep the location they tried to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}