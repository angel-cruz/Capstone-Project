
import Project from '../models/Project.js';

// Handle project operation errors
const handleProjectError = (res, error) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid project information',
    });
  }

  console.error('Project error:', error.name);

  return res.status(500).json({
    success: false,
    message: 'An error occurred while processing the project',
  });
};

// Create a new project
export const createProject = async (req, res) => {
  try {
    const { name, description } = req.projectData;

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project,
    });
  } catch (error) {
    return handleProjectError(res, error);
  }
};

// Retrieve all projects owned by the authenticated user
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    return handleProjectError(res, error);
  }
};

// Retrieve an individual owned project
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    return handleProjectError(res, error);
  }
};

// Update an existing owned project
export const updateProject = async (req, res) => {
  try {
    const { name, description } = req.projectData;

    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      {
        $set: {
          name,
          description,
        },
      },
      {
        returnDocument: 'after',
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      project,
    });
  } catch (error) {
    return handleProjectError(res, error);
  }
};

// Delete an existing owned project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    return handleProjectError(res, error);
  }
};
