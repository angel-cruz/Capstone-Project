import express from 'express';
import cors from 'cors';

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Pro-Tasker API is running',
  });
});
