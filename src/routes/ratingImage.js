const express = require('express');
const router = express.Router();
const ratingImageController = require('../controllers/ratingImageController');

// Lấy ảnh đánh giá theo ratings_id
router.get('/:ratings_id', ratingImageController.getImagesByRatingId);

// Thêm ảnh đánh giá
router.post('/', ratingImageController.addRatingImage);

// Cập nhật ảnh đánh giá
router.put('/:id', ratingImageController.updateRatingImage);

// Xóa ảnh đánh giá
router.delete('/:id', ratingImageController.deleteRatingImage);

module.exports = router;
