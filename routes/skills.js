const express = require('express');
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const skills = await Skill.find()
      .populate('owner', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json(skills);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid skill ID',
      });
    }

    const skill = await Skill.findById(req.params.id)
      .populate('owner', 'username email');

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found',
      });
    }

    res.status(200).json(skill);
  } catch (err) {
    next(err);
  }
});

router.post('/', auth, async (req, res, next) => {
  try {
    const { name, category, proficiency } = req.body;

    if (!name || !category || proficiency === undefined) {
      return res.status(400).json({
        message: 'Name, category, and proficiency are required',
      });
    }

    if (proficiency < 0 || proficiency > 100) {
      return res.status(400).json({
        message: 'Proficiency must be between 0 and 100',
      });
    }

    const skill = await Skill.create({
      name: name.trim(),
      category: category.trim(),
      proficiency,
      owner: req.user.id,
    });

    res.status(201).json({
      message: 'Skill created successfully',
      skill,
    });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid skill ID',
      });
    }

    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found',
      });
    }

    if (skill.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to update this skill',
      });
    }

    const { name, category, proficiency } = req.body;

    if (name !== undefined) {
      skill.name = name.trim();
    }

    if (category !== undefined) {
      skill.category = category.trim();
    }

    if (proficiency !== undefined) {
      if (proficiency < 0 || proficiency > 100) {
        return res.status(400).json({
          message: 'Proficiency must be between 0 and 100',
        });
      }

      skill.proficiency = proficiency;
    }

    await skill.save();

    res.status(200).json({
      message: 'Skill updated successfully',
      skill,
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid skill ID',
      });
    }

    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: 'Skill not found',
      });
    }

    if (skill.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to delete this skill',
      });
    }

    await skill.deleteOne();

    res.status(200).json({
      message: 'Skill deleted successfully',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
