import { Link, useParams } from 'react-router-dom';

function EditProject() {
  const { id } = useParams();

  return (
    <div className="card shadow-sm">
      <div className="card-body p-4">
        <h1 className="h3">Edit Project</h1>

        <p>Project ID: {id}</p>

        <p className="text-secondary">
          The project update form will be implemented soon.
        </p>

        <Link to={`/projects/${id}`} className="btn btn-secondary">
          Cancel
        </Link>
      </div>
    </div>
  );
}

export default EditProject;
