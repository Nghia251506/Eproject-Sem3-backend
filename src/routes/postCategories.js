const express = require('express');
const router = express.Router();
const postCategoryController = require('../controllers/postCategoryController');

// Get all post categories
router.get('/', postCategoryController.getAllCategories);
// Get a post category by id
router.get('/:id', postCategoryController.getCategoryById);
// Create a new post category
router.post('/', postCategoryController.createCategory);
// Update a post category
router.put('/:id', postCategoryController.updateCategory);
// Delete a post category
router.delete('/:id', postCategoryController.deleteCategory);

module.exports = router;
