function EmptyState({ title, message, children }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body text-center py-5">
        <h2 className="h5">{title}</h2>

        <p className="text-secondary">{message}</p>

        {children}
      </div>
    </div>
  );
}

export default EmptyState;
