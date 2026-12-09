import api from './axios.js';

// Retrieve projects owned by the authenticated user
export const getProjects = async (signal) => {
  const response = await api.get('/projects', {
    signal,
  });

  return response.data.projects;
};
