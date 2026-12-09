import { rateLimit } from 'express-rate-limit';

// Limit general API requests
export const createApiLimiter = () => {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      message: 'Too many requests. Please try again later.',
    },
  });
};

// Limit login and registration requests
export const createAuthLimiter = () => {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      success: false,
      message: 'Too many authentication attempts. Try again later.',
    },
  });
};