import { Navigate, Outlet } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';

function PublicRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="text-center py-5" role="status">
        <div className="spinner-border text-primary">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Prevent logged-in users from accessing login or register
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
