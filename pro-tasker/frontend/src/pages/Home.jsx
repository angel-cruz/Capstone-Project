import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section className="text-center py-5">
        <h1 className="display-5 fw-bold">Welcome to Pro-Tasker</h1>

        <p className="lead text-secondary mb-4">
          Create, organize and manage your personal projects in one place.
        </p>

        <div className="d-flex justify-content-center gap-3">
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>

          <Link to="/login" className="btn btn-outline-primary">
            Login
          </Link>
        </div>
      </section>

      <section className="row g-4 mt-3">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Create Projects</h2>
              <p className="text-secondary">
                Create projects with names and descriptions.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Stay Organized</h2>
              <p className="text-secondary">
                View and manage your projects from one dashboard.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Secure Access</h2>
              <p className="text-secondary">
                Manage your own projects using a personal account.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
