import { Link, useParams } from 'react-router-dom';

function ProjectDetails() {
  const { id } = useParams();

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        <h1 className="h3">Project Details</h1>

        <p>Project ID: {id}</p>

        <div className="d-flex flex-wrap gap-2">
          <Link to={`/projects/${id}/edit`} className="btn btn-primary">
            Edit Project
          </Link>

          <Link to="/dashboard" className="btn btn-secondary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
