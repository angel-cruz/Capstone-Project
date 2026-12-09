import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h1 className="h2 mb-0">My Projects</h1>

        <Link to="/projects/new" className="btn btn-primary">
          + New Project
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="card-body text-center py-5">
          <h2 className="h5">Project Dashboard</h2>

          <p className="text-secondary">
            Your projects will appear here once the API integration is complete.
          </p>

          <Link to="/projects/new" className="btn btn-primary">
            Create a Project
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
