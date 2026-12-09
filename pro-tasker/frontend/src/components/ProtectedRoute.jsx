import { Navigate, Outlet, useLocation } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';
import LoadingSpinner from './LoadingSpinner.jsx';

function ProtectedRoute() {
  const { user, isAuthenticated, loading, sessionError, sessionExpired } =
    useAuth();

  const location = useLocation();

  // Wait for session restoration
  if (loading) {
    return <LoadingSpinner message="Checking your session..." />;
  }

  // Handle session restoration errors
  if (sessionError) {
    return (
      <div className="alert alert-danger" role="alert">
        <p>{sessionError}</p>

        <button
          type="button"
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
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          message: sessionExpired
            ? 'Your session is no longer valid. Please log in again.'
            : undefined,
          messageType: sessionExpired ? 'warning' : undefined,
        }}
        replace
      />
    );
  }

  // Reset private component state if the user changes
  return <Outlet key={user.id} />;
}

export default ProtectedRoute;
