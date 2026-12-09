import dotenv from 'dotenv';

import connectDB from './config/db.js';
import User from './models/User.js';
import Project from './models/Project.js';

import { createApp } from './app.js';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Start the application
const startServer = async () => {
  try {
    // Validate the JWT secret
    if (
      !process.env.JWT_SECRET ||
      process.env.JWT_SECRET.length < 32
    ) {
      throw new Error('A strong JWT_SECRET is required');
    }

    // Connect to MongoDB
    await connectDB();

    // Initialize database indexes
    await User.init();
    await Project.init();

    const app = createApp();

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      'Application startup failed:',
      error.message
    );

    process.exit(1);
  }
};

startServer();