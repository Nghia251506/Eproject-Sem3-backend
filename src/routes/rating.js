const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');

// Thêm đánh giá mới
router.post('/', ratingController.createRating);

// Lấy đánh giá của sản phẩm theo product_id
router.get('/product/:product_id', ratingController.getProductRatings);

// Lấy điểm trung bình và tổng đánh giá của sản phẩm
router.get('/product/:product_id/average', ratingController.getAverageRating);

// Cập nhật đánh giá theo id
router.put('/:id', ratingController.updateRating);

// Xóa đánh giá theo id
router.delete('/:id', ratingController.deleteRating);

module.exports = router;
