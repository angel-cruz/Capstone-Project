import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  const { _id, name, description, createdAt } = project;

  // Format the MongoDB creation date
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h2 className="h5 card-title text-break">{name}</h2>

        <p className="card-text text-secondary text-break">{description}</p>

        <p className="small text-secondary mt-auto mb-3">
          Created: {formattedDate}
        </p>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to={`/projects/${_id}`}
            className="btn btn-outline-primary btn-sm"
          >
            View Project
          </Link>

          <Link
            to={`/projects/${_id}/edit`}
            className="btn btn-outline-secondary btn-sm"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
