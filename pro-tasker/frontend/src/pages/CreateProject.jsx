import { useNavigate } from 'react-router-dom';

import ProjectForm from '../components/ProjectForm.jsx';
import { createProject } from '../api/projectApi.js';

function CreateProject() {
  const navigate = useNavigate();

  // Create a project and return to the dashboard
  const handleCreate = async (projectData) => {
    await createProject(projectData);

    navigate('/dashboard', {
      replace: true,
      state: {
        message: 'Project created successfully.',
      },
    });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">Create Project</h1>

            <p className="text-secondary">
              Enter the information for your new project.
            </p>

            <ProjectForm
              onSubmit={handleCreate}
              submitLabel="Create Project"
              cancelPath="/dashboard"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateProject;
