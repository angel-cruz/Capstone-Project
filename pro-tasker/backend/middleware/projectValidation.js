
import mongoose from 'mongoose';

// Validate project request data
export const validateProject = (req, res, next) => {
  const body = req.body;

  // Require a JSON object
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid project data',
    });
  }

  // Only allow supported project fields
  const allowedFields = ['name', 'description'];

  const hasInvalidFields = Object.keys(body).some(
    (field) => !allowedFields.includes(field)
  );

  if (hasInvalidFields) {
    return res.status(400).json({
      success: false,
      message: 'Unsupported project fields',
    });
  }

  const { name, description } = body;

  // Validate field types and required values
  if (
    typeof name !== 'string' ||
    typeof description !== 'string' ||
    !name.trim() ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: 'Project name and description are required',
    });
  }

  // Normalize project data
  const normalizedName = name.trim();
  const normalizedDescription = description.trim();

  // Validate name length
  if (normalizedName.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Project name cannot exceed 100 characters',
    });
  }

  // Validate description length
  if (normalizedDescription.length > 1000) {
    return res.status(400).json({
      success: false,
      message: 'Project description cannot exceed 1000 characters',
    });
  }

  // Store validated project data
  req.projectData = {
    name: normalizedName,
    description: normalizedDescription,
  };

  return next();
};

// Validate MongoDB project identifiers
export const validateProjectId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid project ID',
    });
  }

  return next();
};
