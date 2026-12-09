// Validate project form data
const validateProject = (projectData) => {
  const errors = {};

  const name = projectData.name.trim();
  const description = projectData.description.trim();

  // Validate project name
  if (!name) {
    errors.name = 'Project name is required.';
  } else if (name.length > 100) {
    errors.name = 'Project name cannot exceed 100 characters.';
  }

  // Validate project description
  if (!description) {
    errors.description = 'Project description is required.';
  } else if (description.length > 1000) {
    errors.description = 'Project description cannot exceed 1000 characters.';
  }

  return errors;
};

export default validateProject;
