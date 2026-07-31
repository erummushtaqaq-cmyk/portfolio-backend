const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },

    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },

    techStack: {
      type: [String],
      default: [],
    },

    category: {
      type: String,
      enum: [
        'Web Development',
        'Mobile Development',
        'Graphic Design',
        'Data Analysis',
      ],
      required: [true, 'Project category is required'],
      trim: true,
    },

    githubLink: {
      type: String,
      trim: true,
    },

    liveLink: {
      type: String,
      trim: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
