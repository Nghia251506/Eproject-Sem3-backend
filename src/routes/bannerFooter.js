const express = require('express');
const router = express.Router();
const bannerFooterController = require('../controllers/bannerFooterController');

// Get all banner footers
router.get('/', bannerFooterController.getAllBannerFooters);

// Create a new banner footer
router.post('/', bannerFooterController.createBannerFooter);

// Update a banner footer
router.put('/:id', bannerFooterController.updateBannerFooter);

// Delete a banner footer
router.delete('/:id', bannerFooterController.deleteBannerFooter);

module.exports = router;
