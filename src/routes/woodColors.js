const express = require('express');
const router = express.Router();
const woodColorController = require('../controllers/woodColorController');

// Get all wood colors
router.get('/', woodColorController.getAllColors);
// Get a wood color by id
router.get('/:id', woodColorController.getColorById);
// Get wood colors by category id
router.get('/category/:category_id', woodColorController.getColorsByCategoryId);
// Create a new wood color
router.post('/', woodColorController.createColor);
// Update a wood color
router.put('/:id', woodColorController.updateColor);
// Delete a wood color
router.delete('/:id', woodColorController.deleteColor);

module.exports = router;
