import api from './axios.js';

// Validate an individual project returned by the API
const validateResponse = (project) => {
  if (
    !project ||
    typeof project._id !== 'string' ||
    typeof project.name !== 'string' ||
    typeof project.description !== 'string'
  ) {
    throw new Error('Invalid project response');
  }

  return project;
};

// Retrieve all owned projects
export const getProjects = async (signal) => {
  const response = await api.get('/projects', {
    signal,
  });

  const projects = response.data.projects;

  if (!Array.isArray(projects)) {
    throw new Error('Invalid projects response');
  }

  return projects.map(validateResponse);
};

// Retrieve an individual project
export const getProjectById = async (id, signal) => {
  const response = await api.get(`/projects/${id}`, {
    signal,
  });

  return validateResponse(response.data.project);
};

// Create a new project
export const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);

  return validateResponse(response.data.project);
};

// Update an existing project
export const updateProject = async (id, projectData) => {
  const response = await api.put(`/projects/${id}`, projectData);

  return validateResponse(response.data.project);
};

// Delete an existing project
export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);

  return response.data;
};
