function SuccessAlert({ message, onDismiss }) {
  if (!message) {
    return null;
  }

  return (
    <div className="alert alert-success alert-dismissible" role="status">
      {message}

      <button
        type="button"
        className="btn-close"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      />
    </div>
  );
}

export default SuccessAlert;
