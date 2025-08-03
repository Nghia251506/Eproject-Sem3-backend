const express = require('express');
const router = express.Router();
const { getProductContent, updateProductContent, deleteProductContent } = require('../controllers/productContentController');

// Lấy product content
router.get('/', getProductContent);

// Cập nhật hoặc thêm mới product content
router.put('/', updateProductContent);

// Xóa product content
router.delete('/:id', deleteProductContent);

module.exports = router;
