const express = require('express');
const router = express.Router();
const { getFooterLogo, updateFooterLogo } = require('../controllers/footerLogoController');

// Lấy footer logo
router.get('/', getFooterLogo);

// Cập nhật hoặc thêm mới footer logo
router.put('/', updateFooterLogo);

module.exports = router;
