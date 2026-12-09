import test from 'node:test';
import assert from 'node:assert/strict';

import Project from '../models/Project.js';

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

// Sample identifiers
const userId = '507f1f77bcf86cd799439011';
const projectId = '507f1f77bcf86cd799439012';

// Sample project data
const projectData = {
  name: 'Portfolio Website',
  description: 'Build a portfolio',
};

const sampleProject = {
  _id: projectId,
  owner: userId,
  ...projectData,
};

// Create a mock Express request
const createRequest = () => {
  return {
    user: { _id: userId },
    params: { id: projectId },
    projectData: { ...projectData },
  };
};

// Create a mock Express response
const createResponse = () => {
  return {
    statusCode: 200,
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(data) {
      this.body = data;
      return this;
    },
  };
};

// Test project creation
test('creates a project using the authenticated owner', async (t) => {
  const req = createRequest();
  const res = createResponse();

  // Simulate a client attempting to supply another owner
  req.body = {
    ...projectData,
    owner: '507f1f77bcf86cd799439099',
  };

  const createMock = t.mock.method(Project, 'create', async (data) => {
    assert.deepEqual(data, {
      ...projectData,
      owner: userId,
    });

    return sampleProject;
  });

  await createProject(req, res);

  assert.equal(createMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 201);
  assert.equal(res.body.success, true);
  assert.deepEqual(res.body.project, sampleProject);
});

// Test retrieval of owned projects
test('retrieves only projects owned by the user', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const findMock = t.mock.method(Project, 'find', (filter) => {
    assert.deepEqual(filter, {
      owner: userId,
    });

    return {
      sort: async (options) => {
        assert.deepEqual(options, {
          createdAt: -1,
        });

        return [sampleProject];
      },
    };
  });

  await getProjects(req, res);

  assert.equal(findMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.count, 1);
  assert.deepEqual(res.body.projects, [sampleProject]);
});

// Test retrieval of an individual project
test('retrieves an individual owned project', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const findMock = t.mock.method(Project, 'findOne', async (filter) => {
    assert.deepEqual(filter, {
      _id: projectId,
      owner: userId,
    });

    return sampleProject;
  });

  await getProjectById(req, res);

  assert.equal(findMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body.project, sampleProject);
});

// Test a missing or unauthorized project
test('returns 404 when an owned project is not found', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const findMock = t.mock.method(Project, 'findOne', async (filter) => {
    assert.deepEqual(filter, {
      _id: projectId,
      owner: userId,
    });

    return null;
  });

  await getProjectById(req, res);

  assert.equal(findMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 404);
  assert.equal(res.body.success, false);
});

// Test project updates
test('updates an owned project with validation enabled', async (t) => {
  const req = createRequest();
  const res = createResponse();

  req.projectData.name = 'Updated Portfolio';

  const updatedProject = {
    ...sampleProject,
    name: 'Updated Portfolio',
  };

  const updateMock = t.mock.method(
    Project,
    'findOneAndUpdate',
    async (filter, update, options) => {
      assert.deepEqual(filter, {
        _id: projectId,
        owner: userId,
      });

      assert.deepEqual(update, {
        $set: {
          name: 'Updated Portfolio',
          description: projectData.description,
        },
      });

      assert.equal(options.runValidators, true);
      assert.equal(options.returnDocument, 'after');

      return updatedProject;
    }
  );

  await updateProject(req, res);

  assert.equal(updateMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body.project, updatedProject);
});

// Test unauthorized or missing project updates
test('returns 404 when an owned project cannot be updated', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const updateMock = t.mock.method(
    Project,
    'findOneAndUpdate',
    async (filter) => {
      assert.deepEqual(filter, {
        _id: projectId,
        owner: userId,
      });

      return null;
    }
  );

  await updateProject(req, res);

  assert.equal(updateMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 404);
  assert.equal(res.body.success, false);
});

// Test project deletion
test('deletes an owned project', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const deleteMock = t.mock.method(
    Project,
    'findOneAndDelete',
    async (filter) => {
      assert.deepEqual(filter, {
        _id: projectId,
        owner: userId,
      });

      return sampleProject;
    }
  );

  await deleteProject(req, res);

  assert.equal(deleteMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
});

// Test unauthorized or missing project deletion
test('returns 404 when an owned project cannot be deleted', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const deleteMock = t.mock.method(
    Project,
    'findOneAndDelete',
    async (filter) => {
      assert.deepEqual(filter, {
        _id: projectId,
        owner: userId,
      });

      return null;
    }
  );

  await deleteProject(req, res);

  assert.equal(deleteMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 404);
  assert.equal(res.body.success, false);
});

// Test unexpected database errors
test('returns a generic 500 response on database failure', async (t) => {
  const req = createRequest();
  const res = createResponse();

  const createMock = t.mock.method(Project, 'create', async () => {
    throw new Error('Database connection failed');
  });

  await createProject(req, res);

  assert.equal(createMock.mock.callCount(), 1);
  assert.equal(res.statusCode, 500);
  assert.equal(res.body.success, false);

  assert.equal(
    res.body.message,
    'An error occurred while processing the project'
  );
});
