const express = require('express');
const router = express.Router();
const woodColorCategoryController = require('../controllers/woodColorCategoryController');

// Get all wood color categories
router.get('/', woodColorCategoryController.getAllCategories);
// Get category by id
router.get('/:id', woodColorCategoryController.getCategoryById);
// Create a new category
router.post('/', woodColorCategoryController.createCategory);
// Update a category
router.put('/:id', woodColorCategoryController.updateCategory);
// Delete a category
router.delete('/:id', woodColorCategoryController.deleteCategory);

module.exports = router;
