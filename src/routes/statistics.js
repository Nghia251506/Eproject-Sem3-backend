const express = require('express');
const router = express.Router();
const statisticsController = require('../controllers/statisticsController');

// Lấy tất cả thống kê
router.get('/', statisticsController.getAllStatistics);

// Tạo thống kê mới
router.post('/', statisticsController.createStatistic);

// Cập nhật thống kê
router.put('/:id', statisticsController.updateStatistic);

// Xóa thống kê
router.delete('/:id', statisticsController.deleteStatistic);

module.exports = router;
