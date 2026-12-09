import test from 'node:test';
import assert from 'node:assert/strict';

import {
  validateProject,
  validateProjectId,
} from '../middleware/projectValidation.js';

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

// Test valid project data
test('accepts and normalizes valid project data', () => {
  const req = {
    body: {
      name: '  Portfolio  ',
      description: '  Build a portfolio  ',
    },
  };

  const res = createResponse();
  let nextCalled = false;

  validateProject(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);

  assert.deepEqual(req.projectData, {
    name: 'Portfolio',
    description: 'Build a portfolio',
  });
});

// Define invalid request scenarios
const invalidRequests = [
  ['missing request body', undefined],

  ['array request body', []],

  ['string request body', 'invalid'],

  ['missing project name', { description: 'Description' }],

  ['missing description', { name: 'Project' }],

  ['numeric name', { name: 123, description: 'Description' }],

  ['numeric description', { name: 'Project', description: 123 }],

  ['blank name', { name: '   ', description: 'Description' }],

  ['blank description', { name: 'Project', description: '   ' }],

  [
    'long project name',
    {
      name: 'a'.repeat(101),
      description: 'Description',
    },
  ],

  [
    'long project description',
    {
      name: 'Project',
      description: 'a'.repeat(1001),
    },
  ],

  [
    'client-supplied owner',
    {
      name: 'Project',
      description: 'Description',
      owner: '507f1f77bcf86cd799439011',
    },
  ],

  [
    'unsupported fields',
    {
      name: 'Project',
      description: 'Description',
      createdAt: '2026-12-09',
    },
  ],
];

// Test each invalid request
for (const [name, body] of invalidRequests) {
  test(`rejects ${name}`, () => {
    const req = { body };
    const res = createResponse();

    let nextCalled = false;

    validateProject(req, res, () => {
      nextCalled = true;
    });

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(nextCalled, false);
  });
}

// Test a valid MongoDB ObjectId
test('accepts a valid project ID', () => {
  const req = {
    params: {
      id: '507f1f77bcf86cd799439011',
    },
  };

  const res = createResponse();
  let nextCalled = false;

  validateProjectId(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
});

// Test an invalid MongoDB ObjectId
test('rejects an invalid project ID', () => {
  const req = {
    params: {
      id: 'invalid-id',
    },
  };

  const res = createResponse();
  let nextCalled = false;

  validateProjectId(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 400);
  assert.equal(res.body.success, false);
  assert.equal(nextCalled, false);
});
