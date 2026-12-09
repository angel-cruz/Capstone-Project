
import mongoose from 'mongoose';

// Define the project schema
const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: [100, 'Project name cannot exceed 100 characters'],
    },

    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [
        1000,
        'Project description cannot exceed 1000 characters',
      ],
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Project owner is required'],
      immutable: true,
    },
  },
  {
    timestamps: true,
  }
);

// Improve queries that retrieve projects by owner
projectSchema.index({ owner: 1, createdAt: -1 });

// Create the Project model
const Project = mongoose.model('Project', projectSchema);

export default Project;
