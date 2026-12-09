import { Navigate, Outlet, useLocation } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';

function ProtectedRoute() {
  const { isAuthenticated, loading, sessionError } = useAuth();

  const location = useLocation();

  // Wait until the session check finishes
  if (loading) {
    return (
      <div className="text-center py-5" role="status">
        <div className="spinner-border text-primary">
          <span className="visually-hidden">Loading...</span>
        </div>

        <p className="mt-3">Checking your session...</p>
      </div>
    );
  }

  // Display connection errors instead of redirecting
  if (sessionError) {
    return (
      <div className="alert alert-danger" role="alert">
        <p>{sessionError}</p>

        <button
          className="btn btn-outline-danger"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
