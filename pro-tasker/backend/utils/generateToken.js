import jwt from 'jsonwebtoken';

// Shared authentication cookie settings
export const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === 'production';

  const isCrossSite = isProduction && process.env.COOKIE_SAME_SITE === 'none';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isCrossSite ? 'none' : 'lax',
    path: '/',
  };
};

// Generate a JWT and store it in a cookie
const generateToken = (res, userId) => {
  const token = jwt.sign(
    { userId: userId.toString() },
    process.env.JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: '1d',
    }
  );

  // Set the authentication cookie
  res.cookie('jwt', token, {
    ...getCookieOptions(),
    maxAge: 24 * 60 * 60 * 1000,
  });
};

export default generateToken;
