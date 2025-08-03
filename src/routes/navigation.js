const express = require('express');
const router = express.Router();
const navigationController = require('../controllers/navigationController');

// Lấy thông tin navigation
router.get('/', navigationController.getNavigation);

// Cập nhật thông tin navigation
router.put('/', navigationController.updateNavigation);

module.exports = router;
