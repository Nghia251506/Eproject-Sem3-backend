const express = require('express');
const router = express.Router();
const bannerProductController = require('../controllers/bannerProductController');

// Lấy banner
router.get('/', bannerProductController.getBanner);

// Cập nhật banner
router.put('/', bannerProductController.updateBanner);

module.exports = router;
