const express = require('express');
const router = express.Router();
const { getDeal, updateDeal } = require('../controllers/dealController');

// Lấy deal
router.get('/', getDeal);

// Cập nhật hoặc thêm mới deal
router.put('/', updateDeal);

module.exports = router;
