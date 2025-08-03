const express = require('express');
const router = express.Router();
const { getIntroductoryContent, updateIntroductoryContent } = require('../controllers/introductoryContentController');

// Lấy introductory content
router.get('/', getIntroductoryContent);

// Cập nhật hoặc thêm mới introductory content
router.put('/', updateIntroductoryContent);

module.exports = router;
