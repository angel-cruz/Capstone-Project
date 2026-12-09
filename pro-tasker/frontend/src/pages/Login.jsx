import { useState } from 'react';

import { Link, useLocation, useNavigate } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';
import getErrorMessage from '../utils/getErrorMessage.js';

function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const notificationMessage = location.state?.message;

  const notificationType =
    location.state?.messageType === 'warning' ? 'warning' : 'success';

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Submit login credentials
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setError('');

    const { email, password } = formData;

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (new TextEncoder().encode(password).length > 72) {
      setError('Invalid login information.');
      return;
    }

    setSubmitting(true);

    try {
      await login({
        email: email.trim().toLowerCase(),
        password,
      });

      // Return to the originally requested protected page
      const from = location.state?.from;

      const destination =
        from?.pathname?.startsWith('/') && !from.pathname.startsWith('//')
          ? {
              pathname: from.pathname,
              search: from.search || '',
              hash: from.hash || '',
            }
          : '/dashboard';

      navigate(destination, { replace: true });
    } catch (error) {
      setError(getErrorMessage(error, 'Login failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">Welcome Back</h1>

            <p className="text-secondary">Log in to manage your projects.</p>

            {notificationMessage && !error && (
              <div className={`alert alert-${notificationType}`} role="status">
                {notificationMessage}
              </div>
            )}

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  maxLength={72}
                  autoComplete="current-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={submitting}
              >
                {submitting ? 'Logging In...' : 'Login'}
              </button>
            </form>

            <p className="mt-3 mb-0">
              Don't have an account? <Link to="/register">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
