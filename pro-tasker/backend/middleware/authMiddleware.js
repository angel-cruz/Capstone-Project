import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

// Protect routes from unauthenticated users
export const protect = async (req, res, next) => {
  const token = req.cookies?.jwt;

  // Check if an authentication token exists
  if (!token || typeof token !== 'string') {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token',
    });
  }

  let decoded;

  try {
    // Verify the JWT signature and expiration
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, invalid or expired token',
    });
  }

  // Validate the user ID and expiration claim
  if (
    !decoded ||
    typeof decoded.userId !== 'string' ||
    !mongoose.isObjectIdOrHexString(decoded.userId) ||
    !Number.isFinite(decoded.exp)
  ) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, invalid token',
    });
  }

  try {
    // Find the authenticated user
    const user = await User.findById(decoded.userId).select(
      'name email createdAt'
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, user not found',
      });
    }

    // Attach the user to the request
    req.user = user;

    // Continue to the controller
    return next();
  } catch (error) {
    console.error('Authentication error:', error.name);

    return res.status(500).json({
      success: false,
      message: 'An error occurred during authentication',
    });
  }
};
