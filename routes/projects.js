const express = require('express');
const mongoose = require('mongoose');
const Project = require('../models/Project');
const auth = require('../middleware/auth');

const router = express.Router();

// URL validation
const urlRegex = /^(https?:\/\/)?([\w.-]+)+(:\d+)?(\/([\w/_.]*)?)?$/i;

// @route   GET /api/projects
// @desc    Get all projects (public)
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find()
      .populate('owner', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json(projects);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/projects/:id
// @desc    Get a single project (public)
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid project ID' });
    }

    const project = await Project.findById(req.params.id)
      .populate('owner', 'username email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/projects
// @desc    Create a new project (protected)
router.post('/', auth, async (req, res, next) => {
  try {
    let { title, description, techStack, githubLink, liveLink } = req.body;

    title = title?.trim();
    description = description?.trim();

    if (!title || !description) {
      return res.status(400).json({
        message: 'Title and description are required',
      });
    }

    if (githubLink && !urlRegex.test(githubLink)) {
      return res.status(400).json({
        message: 'Invalid GitHub URL',
      });
    }

    if (liveLink && !urlRegex.test(liveLink)) {
      return res.status(400).json({
        message: 'Invalid Live Demo URL',
      });
    }

    const project = await Project.create({
      title,
      description,
      techStack,
      githubLink,
      liveLink,
      owner: req.user.id,
    });

    console.log(
      `Project created by user ${req.user.id}: ${project.title}`
    );

    res.status(201).json({
      message: 'Project created successfully',
      project,
    });
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/projects/:id
// @desc    Update a project (protected, owner only)
router.put('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid project ID',
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to update this project',
      });
    }

    const allowedUpdates = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      techStack: req.body.techStack,
      githubLink: req.body.githubLink,
      liveLink: req.body.liveLink,
    };

    if (
      allowedUpdates.githubLink &&
      !urlRegex.test(allowedUpdates.githubLink)
    ) {
      return res.status(400).json({
        message: 'Invalid GitHub URL',
      });
    }

    if (
      allowedUpdates.liveLink &&
      !urlRegex.test(allowedUpdates.liveLink)
    ) {
      return res.status(400).json({
        message: 'Invalid Live Demo URL',
      });
    }

    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      {
        new: true,
        runValidators: true,
      }
    );

    console.log(
      `Project updated by user ${req.user.id}: ${updated.title}`
    );

    res.status(200).json({
      message: 'Project updated successfully',
      project: updated,
    });
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete a project (protected, owner only)
router.delete('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid project ID',
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found',
      });
    }

    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to delete this project',
      });
    }

    console.log(
      `Project deleted by user ${req.user.id}: ${project.title}`
    );

    await project.deleteOne();

    res.status(200).json({
      message: 'Project deleted successfully',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;