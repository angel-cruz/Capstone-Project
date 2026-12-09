function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border text-primary">
        <span className="visually-hidden">Loading...</span>
      </div>

      <p className="text-secondary mt-3 mb-0">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
