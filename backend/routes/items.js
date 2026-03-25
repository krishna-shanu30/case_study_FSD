const express = require('express');
const { protect } = require('../middleware/auth');
const router = express.Router();

// In-memory storage for demo purposes
// In production, replace with MongoDB model
let items = [];
let nextId = 1;

// @desc    Get all items
// @route   GET /api/items
router.get('/', protect, (req, res) => {
  try {
    const userItems = items.filter(item => item.userId === req.user._id.toString());
    res.json(userItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create new item
// @route   POST /api/items
router.post('/', protect, (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required' });
    }

    const newItem = {
      id: nextId++,
      name,
      description,
      userId: req.user._id.toString(),
      createdAt: new Date().toISOString()
    };

    items.push(newItem);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update item
// @route   PUT /api/items/:id
router.put('/:id', protect, (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const itemIndex = items.findIndex(
      item => item.id == id && item.userId === req.user._id.toString()
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    items[itemIndex] = {
      ...items[itemIndex],
      name: name || items[itemIndex].name,
      description: description || items[itemIndex].description,
      updatedAt: new Date().toISOString()
    };

    res.json(items[itemIndex]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete item
// @route   DELETE /api/items/:id
router.delete('/:id', protect, (req, res) => {
  try {
    const { id } = req.params;
    const itemIndex = items.findIndex(
      item => item.id == id && item.userId === req.user._id.toString()
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    items.splice(itemIndex, 1);
    res.json({ message: 'Item removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
