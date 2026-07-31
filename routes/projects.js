const express = require('express');
const mongoose = require('mongoose');
const Project = require('../models/Project');
const ActivityLog = require('../models/ActivityLog');
const auth = require('../middleware/auth');

const router = express.Router();

const urlRegex = /^(https?:\/\/)?([\w.-]+)+(:\d+)?(\/([\w/_.]*)?)?$/i;

const categories = ['Web Development', 'Mobile Development', 'Graphic Design', 'Data Analysis'];

router.get('/', async (req, res, next) => {
  try {
    const { search, category, status } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { techStack: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      if (!categories.includes(category)) {
        return res.status(400).json({ message: 'Invalid project category', allowedCategories: categories });
      }
      filter.category = category;
    }

    if (status) {
      const allowedStatuses = ['Planning', 'In Progress', 'Completed'];
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: 'Invalid project status', allowedStatuses });
      }
      filter.status = status;
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalProjects = await Project.countDocuments(filter);

    const projects = await Project.find(filter)
      .populate('owner', 'username email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      projects,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProjects / limit),
        totalProjects,
        limit,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid project ID' });
    }
    const project = await Project.findById(req.params.id).populate('owner', 'username email');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, async (req, res, next) => {
  try {
    let { title, description, techStack, category, githubLink, liveLink } = req.body;
    title = title?.trim();
    description = description?.trim();
    category = category?.trim();

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Title, description, and category are required' });
    }
    if (!categories.includes(category)) {
      return res.status(400).json({ message: 'Invalid project category', allowedCategories: categories });
    }
    if (githubLink && !urlRegex.test(githubLink)) {
      return res.status(400).json({ message: 'Invalid GitHub URL' });
    }
    if (liveLink && !urlRegex.test(liveLink)) {
      return res.status(400).json({ message: 'Invalid Live Demo URL' });
    }

    const project = await Project.create({ title, description, techStack, category, githubLink, liveLink, owner: req.user.id });

    await ActivityLog.create({
      user: req.user.id,
      action: 'PROJECT_CREATED',
      details: `Created project "${project.title}"`,
    });

    res.status(201).json({ message: 'Project created successfully', project });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid project ID' });
    }
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this project' });
    }

    const allowedUpdates = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim(),
      techStack: req.body.techStack,
      category: req.body.category?.trim(),
      githubLink: req.body.githubLink,
      liveLink: req.body.liveLink,
    };

    if (allowedUpdates.category && !categories.includes(allowedUpdates.category)) {
      return res.status(400).json({ message: 'Invalid project category', allowedCategories: categories });
    }
    if (allowedUpdates.githubLink && !urlRegex.test(allowedUpdates.githubLink)) {
      return res.status(400).json({ message: 'Invalid GitHub URL' });
    }
    if (allowedUpdates.liveLink && !urlRegex.test(allowedUpdates.liveLink)) {
      return res.status(400).json({ message: 'Invalid Live Demo URL' });
    }

    const updated = await Project.findByIdAndUpdate(req.params.id, allowedUpdates, { new: true, runValidators: true });

    await ActivityLog.create({
      user: req.user.id,
      action: 'PROJECT_UPDATED',
      details: `Updated project "${updated.title}"`,
    });

    res.status(200).json({ message: 'Project updated successfully', project: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid project ID' });
    }
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this project' });
    }

    await ActivityLog.create({
      user: req.user.id,
      action: 'PROJECT_DELETED',
      details: `Deleted project "${project.title}"`,
    });

    await project.deleteOne();

    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (err) {
    next(err);
  }
});

router.get('/categories/list', (req, res) => {
  res.status(200).json({ categories });
});

module.exports = router;
