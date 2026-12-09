import { Link, useNavigate, useParams } from 'react-router-dom';

import useProject from '../hooks/useProject.js';
import { updateProject } from '../api/projectApi.js';

import ProjectForm from '../components/ProjectForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { project, loading, error, notFound, retry } = useProject(id);

  // Update the project and return to the dashboard
  const handleUpdate = async (projectData) => {
    await updateProject(id, projectData);

    navigate('/dashboard', {
      replace: true,
      state: {
        message: 'Project updated successfully.',
      },
    });
  };

  // Display loading state
  if (loading) {
    return <LoadingSpinner message="Loading project information..." />;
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

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">Edit Project</h1>

            <p className="text-secondary">Update your project information.</p>

            <ProjectForm
              key={project._id}
              initialValues={{
                name: project.name,
                description: project.description,
              }}
              onSubmit={handleUpdate}
              submitLabel="Save Changes"
              cancelPath={`/projects/${id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProject;
