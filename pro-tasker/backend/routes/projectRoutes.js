
import express from 'express';

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

import { protect } from '../middleware/authMiddleware.js';

import {
  validateProject,
  validateProjectId,
} from '../middleware/projectValidation.js';

const router = express.Router();

// Require authentication for all project routes
router.use(protect);

// Prevent caching of private project responses
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Create and retrieve projects
router
  .route('/')
  .post(validateProject, createProject)
  .get(getProjects);

// Retrieve, update and delete individual projects
router
  .route('/:id')
  .get(validateProjectId, getProjectById)
  .put(validateProjectId, validateProject, updateProject)
  .delete(validateProjectId, deleteProject);

export default router;
