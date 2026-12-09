import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold">404</h1>

      <h2 className="h4">Page Not Found</h2>

      <p className="text-secondary">
        The page you are looking for does not exist.
      </p>

      <Link to="/" className="btn btn-primary">
        Return Home
      </Link>
    </div>
  );
}

export default NotFound;
