
import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';

import Project from '../models/Project.js';

// Create sample project data
const validProject = {
  name: 'Pro-Tasker Capstone',
  description: 'Build a full-stack MERN application',
  owner: new mongoose.Types.ObjectId(),
};

// Test valid project data
test('accepts a valid project', async () => {
  const project = new Project(validProject);

  await assert.doesNotReject(project.validate());
});

// Test missing project name
test('rejects a missing project name', async () => {
  const project = new Project({
    ...validProject,
    name: '',
  });

  await assert.rejects(
    project.validate(),
    /Project name is required/
  );
});

// Test missing project description
test('rejects a missing description', async () => {
  const project = new Project({
    ...validProject,
    description: '',
  });

  await assert.rejects(
    project.validate(),
    /Project description is required/
  );
});

// Test missing owner
test('rejects a missing owner', async () => {
  const project = new Project({
    ...validProject,
    owner: undefined,
  });

  await assert.rejects(
    project.validate(),
    /Project owner is required/
  );
});

// Test invalid owner ID
test('rejects an invalid owner ID', async () => {
  const project = new Project({
    ...validProject,
    owner: 'invalid-id',
  });

  await assert.rejects(
    project.validate(),
    /Cast to ObjectId failed/
  );
});

// Test project name length
test('rejects names longer than 100 characters', async () => {
  const project = new Project({
    ...validProject,
    name: 'a'.repeat(101),
  });

  await assert.rejects(
    project.validate(),
    /Project name cannot exceed 100 characters/
  );
});

// Test project description length
test('rejects descriptions longer than 1000 characters', async () => {
  const project = new Project({
    ...validProject,
    description: 'a'.repeat(1001),
  });

  await assert.rejects(
    project.validate(),
    /Project description cannot exceed 1000 characters/
  );
});

// Test whitespace removal
test('trims project name and description', async () => {
  const project = new Project({
    ...validProject,
    name: '  Portfolio Website  ',
    description: '  Build a portfolio  ',
  });

  await project.validate();

  assert.equal(project.name, 'Portfolio Website');
  assert.equal(project.description, 'Build a portfolio');
});

// Test whitespace-only project name
test('rejects whitespace-only names', async () => {
  const project = new Project({
    ...validProject,
    name: '   ',
  });

  await assert.rejects(
    project.validate(),
    /Project name is required/
  );
});

// Test project owner relationship
test('references the User model', () => {
  const ownerField = Project.schema.path('owner');

  assert.equal(ownerField.options.ref, 'User');
  assert.equal(ownerField.options.immutable, true);
});

// Test timestamp configuration
test('enables automatic timestamps', () => {
  assert.equal(Project.schema.options.timestamps, true);
});

// Test compound index configuration
test('defines a compound index for owned projects', () => {
  const indexes = Project.schema.indexes();

  const hasOwnerIndex = indexes.some(([fields]) => {
    return fields.owner === 1 && fields.createdAt === -1;
  });

  assert.equal(hasOwnerIndex, true);
});
