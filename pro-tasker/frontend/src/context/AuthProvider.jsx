import { useEffect, useState } from 'react';

import AuthContext from './AuthContext.js';
import api from '../api/axios.js';
import getErrorMessage from '../utils/getErrorMessage.js';

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');

  // Restore the user's session when the app loads
  useEffect(() => {
    const controller = new AbortController();

    const restoreSession = async () => {
      try {
        const response = await api.get('/auth/me', {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setUser(response.data.user);
          setSessionError('');
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setUser(null);

        // A 401 means there is no valid session
        if (error.response?.status !== 401) {
          setSessionError(
            getErrorMessage(error, 'Unable to restore your session.')
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      controller.abort();
    };
  }, []);

  // Register a new account
  const register = async (userData) => {
    const response = await api.post('/auth/register', userData);

    return response.data;
  };

  // Log in an existing user
  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);

    setUser(response.data.user);
    setSessionError('');

    return response.data;
  };

  // Log out the current user
  const logout = async () => {
    await api.post('/auth/logout');

    setUser(null);
    setSessionError('');
  };

  const value = {
    user,
    loading,
    sessionError,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
