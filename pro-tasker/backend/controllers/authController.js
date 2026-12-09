import bcrypt from 'bcrypt';
import User from '../models/User.js';
import generateToken, {
  getCookieOptions,
} from '../utils/generateToken.js';
// Register a new user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    // Validate required fields and data types
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and password are required',
      });
    }

    // Normalize user input
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Validate name length
    if (normalizedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Name cannot exceed 100 characters',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail) || normalizedEmail.length > 254) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address',
      });
    }

    // Validate password length
    if (password.length < 12) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 12 characters',
      });
    }

    // Prevent bcrypt password truncation
    if (Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        success: false,
        message: 'Password exceeds the maximum supported length',
      });
    }

    // Check whether the email is already registered
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create the user in MongoDB
    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    // Return user information without the password
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    // Handle duplicate email database errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid registration information',
      });
    }

    console.error('Registration error:', error.name);

    return res.status(500).json({
      success: false,
      message: 'An error occurred during registration',
    });
  }
};

// Log in an existing user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // Validate required fields
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    // Validate input lengths
    if (email.trim().length > 254 || Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        success: false,
        message: 'Invalid login information',
      });
    }

    // Normalize the email address
    const normalizedEmail = email.trim().toLowerCase();

    // Find the user in MongoDB
    const user = await User.findOne({
      email: normalizedEmail,
    }).select('+password');

    // Check if the user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Compare the password with the stored hash
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Generate the authentication token
    generateToken(res, user._id);

    // Return user information
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login error:', error.name);

    return res.status(500).json({
      success: false,
      message: 'An error occurred during login',
    });
  }
};

// Get the currently authenticated user
export const getMe = (req, res) => {
  const user = req.user;

  // Prevent caching of user information
  res.set('Cache-Control', 'no-store');

  return res.status(200).json({
    success: true,
    message: 'User retrieved successfully',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
};

// Log out the current user
export const logoutUser = (req, res) => {
  // Remove the authentication cookie
  res.clearCookie('jwt', getCookieOptions());

  res.set('Cache-Control', 'no-store');

  return res.status(200).json({
    success: true,
    message: 'Logout successful',
  });
};
