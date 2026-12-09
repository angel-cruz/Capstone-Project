import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import useAuth from '../hooks/useAuth.js';
import { getProjects } from '../api/projectApi.js';
import getErrorMessage from '../utils/getErrorMessage.js';

import ProjectCard from '../components/ProjectCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';
import SuccessAlert from '../components/SuccessAlert.jsx';

function Dashboard() {
  const { user } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const successMessage = location.state?.message || '';

  // Dismiss the success notification
  const dismissMessage = () => {
    navigate('/dashboard', {
      replace: true,
      state: null,
    });
  };

  // Retrieve projects when the dashboard loads
  useEffect(() => {
    const controller = new AbortController();

    const loadProjects = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getProjects(controller.signal);

        if (!controller.signal.aborted) {
          setProjects(data);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setProjects([]);

        if (error.response?.status !== 401) {
          setError(getErrorMessage(error, 'Unable to load your projects.'));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      controller.abort();
    };
  }, [retryCount, user.id]);

  // Filter projects by name or description
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredProjects = projects.filter((project) => {
    return (
      project.name.toLowerCase().includes(normalizedSearch) ||
      project.description.toLowerCase().includes(normalizedSearch)
    );
  });

  // Retry a failed request
  const handleRetry = () => {
    setRetryCount((previousCount) => previousCount + 1);
  };

  return (
    <div>
      <SuccessAlert message={successMessage} onDismiss={dismissMessage} />

      {/* Dashboard header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h2 mb-1">My Projects</h1>

          <p className="text-secondary mb-0">Welcome back, {user.name}!</p>
        </div>

        <Link to="/projects/new" className="btn btn-primary">
          + New Project
        </Link>
      </div>

      {/* Loading state */}
      {loading && <LoadingSpinner message="Loading your projects..." />}

      {/* Error state */}
      {!loading && error && (
        <div className="alert alert-danger" role="alert">
          <p className="mb-3">{error}</p>

          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={handleRetry}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Dashboard content */}
      {!loading && !error && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-secondary">Total Projects</h2>

                  <p className="display-6 fw-bold mb-0">{projects.length}</p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-secondary">My Workspace</h2>

                  <p className="h4 mb-0">Private</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search projects */}
          {projects.length > 0 && (
            <div className="mb-4">
              <label htmlFor="projectSearch" className="form-label">
                Search Projects
              </label>

              <input
                id="projectSearch"
                type="search"
                className="form-control"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <p className="small text-secondary mt-2 mb-0">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
            </div>
          )}

          {/* Empty project state */}
          {projects.length === 0 && (
            <EmptyState
              title="No projects yet"
              message="Create your first project to get started."
            >
              <Link to="/projects/new" className="btn btn-primary">
                Create a Project
              </Link>
            </EmptyState>
          )}

          {/* Empty search state */}
          {projects.length > 0 && filteredProjects.length === 0 && (
            <EmptyState
              title="No matching projects"
              message="Try a different search term."
            >
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </button>
            </EmptyState>
          )}

          {/* Project cards */}
          {filteredProjects.length > 0 && (
            <div className="row g-4">
              {filteredProjects.map((project) => (
                <div key={project._id} className="col-12 col-md-6 col-lg-4">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;
