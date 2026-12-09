import { Link } from 'react-router-dom';

function CreateProject() {
  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        <h1 className="h3">Create Project</h1>

        <p className="text-secondary">
          The project creation form will be implemented soon.
        </p>

        <Link to="/dashboard" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default CreateProject;
