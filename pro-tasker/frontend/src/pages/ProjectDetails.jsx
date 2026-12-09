import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import useProject from '../hooks/useProject.js';
import { deleteProject } from '../api/projectApi.js';
import getErrorMessage from '../utils/getErrorMessage.js';

import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';

function ProjectDetails() {
  const { id } = useParams();

  return <ProjectDetailsContent key={id} id={id} />;
}

function ProjectDetailsContent({ id }) {
  const navigate = useNavigate();

  const { project, loading, error, notFound, retry } = useProject(id);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  // Delete the project after user confirmation
  const handleDelete = async () => {
    if (deleting) {
      return;
    }

    const confirmed = window.confirm(
      `Delete "${project.name}"? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setDeleteError('');

    try {
      await deleteProject(id);

      navigate('/dashboard', {
        replace: true,
        state: {
          message: 'Project deleted successfully.',
        },
      });
    } catch (error) {
      // Ignore cancelled requests and expired sessions
      // AuthProvider handles unauthorized requests
      if (error.code !== 'ERR_CANCELED' && error.response?.status !== 401) {
        setDeleteError(getErrorMessage(error, 'Unable to delete project.'));
      }
    } finally {
      setDeleting(false);
    }
  };

  // Display loading state
  if (loading) {
    return <LoadingSpinner message="Loading project details..." />;
  }

  // Handle missing or unauthorized projects
  if (notFound) {
    return (
      <EmptyState
        title="Project Not Found"
        message="This project does not exist or is unavailable."
      >
        <Link to="/dashboard" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </EmptyState>
    );
  }

  // Handle other retrieval errors
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <p>{error}</p>

        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={retry}
          >
            Try Again
          </button>

          <Link to="/dashboard" className="btn btn-outline-secondary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Format project timestamps
  const createdDate = new Date(project.createdAt).toLocaleString();

  const updatedDate = new Date(project.updatedAt).toLocaleString();

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 text-break mb-4">{project.name}</h1>

            {deleteError && (
              <div className="alert alert-danger" role="alert">
                {deleteError}
              </div>
            )}

            <h2 className="h6">Description</h2>

            <p
              className="text-secondary text-break"
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {project.description}
            </p>

            <hr />

            <p className="small text-secondary">Created: {createdDate}</p>

            <p className="small text-secondary">Last Updated: {updatedDate}</p>

            <div className="d-flex flex-wrap gap-2 mt-4">
              {!deleting && (
                <>
                  <Link to={`/projects/${id}/edit`} className="btn btn-primary">
                    Edit Project
                  </Link>

                  <Link to="/dashboard" className="btn btn-outline-secondary">
                    Back to Dashboard
                  </Link>
                </>
              )}

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Project'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
