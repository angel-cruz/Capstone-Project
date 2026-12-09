// Protect state-changing requests against CSRF
const csrfProtection = (allowedOrigin) => {
  return (req, res, next) => {
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    // Read-only requests do not require CSRF validation
    if (safeMethods.includes(req.method)) {
      return next();
    }

    const origin = req.get('Origin');
    const csrfHeader = req.get('X-CSRF-Protection');

    // Only accept requests from the trusted frontend
    if (origin !== allowedOrigin || csrfHeader !== '1') {
      return res.status(403).json({
        success: false,
        message: 'Request blocked by CSRF protection',
      });
    }

    return next();
  };
};

export default csrfProtection;