const express = require('express');
const router = express.Router();
const bannerHomeController = require('../controllers/bannerHomeController');

// Get all banner homes
router.get('/', bannerHomeController.getAllBannerHomes);

// Get banner home by id
router.get('/:id', bannerHomeController.getBannerHomeById);

// Create a new banner home
router.post('/', bannerHomeController.createBannerHome);

// Update a banner home
router.put('/:id', bannerHomeController.updateBannerHome);

// Delete a banner home
router.delete('/:id', bannerHomeController.deleteBannerHome);

module.exports = router;
