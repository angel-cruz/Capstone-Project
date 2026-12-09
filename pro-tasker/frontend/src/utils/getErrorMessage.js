const getErrorMessage = (
  error,
  fallback = 'Something went wrong. Please try again.'
) => {
  // Handle server error responses
  const message = error.response?.data?.message;

  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  // Handle request timeouts
  if (error.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }

  // Handle connection failures
  if (error.code === 'ERR_NETWORK') {
    return 'Unable to connect to the server.';
  }

  return fallback;
};

export default getErrorMessage;
