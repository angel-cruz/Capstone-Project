import { useEffect, useRef, useState } from 'react';

import AuthContext from './AuthContext.js';

import api, {
  advanceAuthGeneration,
  isCurrentGeneration,
} from '../api/axios.js';

import getErrorMessage from '../utils/getErrorMessage.js';

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');
  const [sessionExpired, setSessionExpired] =
    useState(false);

  // Prevent overlapping login and logout operations
  const authBusy = useRef(false);

  // Handle unauthorized project requests
  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,

      (error) => {
        const status = error.response?.status;
        const url = error.config?.url || '';

        const isProjectRequest =
          url === '/projects' ||
          url.startsWith('/projects/');

        const isCurrentRequest = isCurrentGeneration(
          error.config?.authGeneration
        );

        if (
          status === 401 &&
          isProjectRequest &&
          isCurrentRequest &&
          !authBusy.current
        ) {
          advanceAuthGeneration();

          setUser(null);
          setSessionError('');
          setSessionExpired(true);
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, []);

  // Restore the existing session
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

        if (error.response?.status !== 401) {
          setSessionError(
            getErrorMessage(
              error,
              'Unable to restore your session.'
            )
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

  // Register a new user
  const register = async (userData) => {
    const response = await api.post(
      '/auth/register',
      userData
    );

    return response.data;
  };

  // Log in an existing user
  const login = async (credentials) => {
    if (authBusy.current) {
      throw new Error(
        'Authentication is already in progress'
      );
    }

    authBusy.current = true;
    advanceAuthGeneration();

    try {
      const response = await api.post(
        '/auth/login',
        credentials
      );

      advanceAuthGeneration();

      setUser(response.data.user);
      setSessionError('');
      setSessionExpired(false);

      return response.data;
    } finally {
      authBusy.current = false;
    }
  };

  // Log out the current user
  const logout = async () => {
    if (authBusy.current) {
      throw new Error(
        'Authentication is already in progress'
      );
    }

    authBusy.current = true;

    try {
      await api.post('/auth/logout');

      advanceAuthGeneration();

      setUser(null);
      setSessionError('');
      setSessionExpired(false);
    } finally {
      authBusy.current = false;
    }
  };

  const value = {
    user,
    loading,
    sessionError,
    sessionExpired,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;