const express = require('express');
const router = express.Router();
const bannerDeliveryController = require('../controllers/bannerDeliveryController');

// Get banner delivery
router.get('/', bannerDeliveryController.getBannerDelivery);

// Update banner delivery
router.put('/', bannerDeliveryController.updateBannerDelivery);

module.exports = router;
