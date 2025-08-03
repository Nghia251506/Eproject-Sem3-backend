const express = require('express');
const router = express.Router();
const bannerCategoryController = require('../controllers/bannerCategoryController');

// Get all banner categories
router.get('/', bannerCategoryController.getAllBannerCategories);

// Get banner category by category id
router.get('/category/:category_id', bannerCategoryController.getBannerCategoryByCategoryId);

// Get banner category by id
router.get('/:id', bannerCategoryController.getBannerCategoryById);

// Create a new banner category
router.post('/', bannerCategoryController.createBannerCategory);

// Update a banner category
router.put('/:id', bannerCategoryController.updateBannerCategory);

// Delete a banner category
router.delete('/:id', bannerCategoryController.deleteBannerCategory);

module.exports = router;
