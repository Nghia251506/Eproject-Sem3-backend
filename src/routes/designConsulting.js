const express = require('express');
const router = express.Router();
const { getDesignConsulting, updateDesignConsulting } = require('../controllers/designConsultingController');

// Lấy design consulting theo id
router.get('/', getDesignConsulting);

// Cập nhật hoặc thêm mới design consulting
router.put('/', updateDesignConsulting);

module.exports = router;
