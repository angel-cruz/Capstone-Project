import axios from 'axios';

// Track the current authentication session
let authGeneration = 0;

// Start a new authentication generation
export const advanceAuthGeneration = () => {
  authGeneration += 1;

  return authGeneration;
};

// Check whether a response belongs to the current session
export const isCurrentGeneration = (generation) => {
  return generation === authGeneration;
};

// Create the reusable Axios instance
const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api',

  withCredentials: true,
  timeout: 15000,
});

// Configure outgoing requests
api.interceptors.request.use(
  (config) => {
    config.authGeneration = authGeneration;

    const method = config.method?.toUpperCase();

    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    // Add the CSRF header to state-changing requests
    if (!safeMethods.includes(method)) {
      config.headers.set('X-CSRF-Protection', '1');
    }

    return config;
  },
  undefined,
  { synchronous: true }
);

// Reject responses from previous authentication sessions
api.interceptors.response.use(
  (response) => {
    if (
      !isCurrentGeneration(
        response.config.authGeneration
      )
    ) {
      throw new axios.CanceledError(
        'Response belongs to an earlier session'
      );
    }

    return response;
  },

  (error) => {
    if (
      error.config &&
      !isCurrentGeneration(
        error.config.authGeneration
      )
    ) {
      return Promise.reject(
        new axios.CanceledError(
          'Request belongs to an earlier session'
        )
      );
    }

    return Promise.reject(error);
  }
);

export default api;