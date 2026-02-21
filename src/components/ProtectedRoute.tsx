import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useRestaurant } from '@/context/RestaurantContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { restaurantId, isLoading } = useRestaurant();
  const { user, isAdmin, isLoading: authLoading } = useAuth(restaurantId);
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (isLoading) {
    return (
      <div className="admin-loading">
        <p>Loading restaurant...</p>
      </div>
    );
  }
  if (!restaurantId) {
    return (
      <div className="admin-forbidden">
        <h1>Restaurant Not Found</h1>
        <p>The requested restaurant does not exist.</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="admin-forbidden">
        <h1>Access Denied</h1>
        <p>You do not have admin access to this restaurant.</p>
      </div>
    );
  }

  return <>{children}</>;
}
