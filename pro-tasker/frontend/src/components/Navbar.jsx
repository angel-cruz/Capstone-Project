import { useState } from 'react';

import { Link, NavLink, useNavigate } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';
import getErrorMessage from '../utils/getErrorMessage.js';

function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth();

  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState('');

  // Log out the authenticated user
  const handleLogout = async () => {
    setLoggingOut(true);
    setError('');

    try {
      await logout();

      navigate('/login', {
        replace: true,
        state: {
          message: 'You have been logged out successfully.',
        },
      });
    } catch (error) {
      setError(getErrorMessage(error, 'Logout failed.'));
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Pro-Tasker
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
            aria-controls="navbarMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <div className="navbar-nav ms-auto align-items-lg-center">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>

              {!loading && (
                <>
                  {isAuthenticated ? (
                    <>
                      <NavLink className="nav-link" to="/dashboard">
                        Dashboard
                      </NavLink>

                      <span className="navbar-text mx-lg-3">
                        Welcome, {user.name}
                      </span>

                      <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={handleLogout}
                        disabled={loggingOut}
                      >
                        {loggingOut ? 'Logging Out...' : 'Logout'}
                      </button>
                    </>
                  ) : (
                    <>
                      <NavLink className="nav-link" to="/login">
                        Login
                      </NavLink>

                      <NavLink className="nav-link" to="/register">
                        Register
                      </NavLink>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {error && (
        <div className="container mt-3">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
