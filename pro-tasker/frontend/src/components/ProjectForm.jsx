import { useState } from 'react';
import { Link } from 'react-router-dom';

import validateProject from '../utils/validateProject.js';
import getErrorMessage from '../utils/getErrorMessage.js';

function ProjectForm({
  initialValues = { name: '', description: '' },
  onSubmit,
  submitLabel = 'Save Project',
  cancelPath = '/dashboard',
}) {
  const [formData, setFormData] = useState({
    name: initialValues.name,
    description: initialValues.description,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Update individual form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: '',
    }));

    setServerError('');
  };

  // Validate and submit project information
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setServerError('');

    const validationErrors = validateProject(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      await onSubmit({
        name: formData.name.trim(),
        description: formData.description.trim(),
      });
    } catch (error) {
      // Ignore cancelled requests and expired sessions
      // AuthProvider handles unauthorized requests
      if (error.code !== 'ERR_CANCELED' && error.response?.status !== 401) {
        setServerError(getErrorMessage(error, 'Unable to save your project.'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="alert alert-danger" role="alert">
          {serverError}
        </div>
      )}

      <fieldset disabled={submitting}>
        {/* Project name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Project Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={formData.name}
            onChange={handleChange}
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="nameCount nameError"
            required
          />

          <div id="nameError" className="invalid-feedback">
            {errors.name}
          </div>

          <div id="nameCount" className="form-text">
            {formData.name.length}/100 characters
          </div>
        </div>

        {/* Project description */}
        <div className="mb-4">
          <label htmlFor="description" className="form-label">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            value={formData.description}
            onChange={handleChange}
            maxLength={1000}
            rows={5}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="descriptionCount descriptionError"
            required
          />

          <div id="descriptionError" className="invalid-feedback">
            {errors.description}
          </div>

          <div id="descriptionCount" className="form-text">
            {formData.description.length}/1000 characters
          </div>
        </div>

        {/* Form actions */}
        <div className="d-flex flex-wrap gap-2">
          <button type="submit" className="btn btn-primary">
            {submitting ? 'Saving...' : submitLabel}
          </button>

          {!submitting && (
            <Link to={cancelPath} className="btn btn-outline-secondary">
              Cancel
            </Link>
          )}
        </div>
      </fieldset>
    </form>
  );
}

export default ProjectForm;
