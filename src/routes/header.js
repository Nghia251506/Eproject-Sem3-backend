const express = require("express");
const router = express.Router();
const headerController = require("../controllers/headerController");
const { authenticateJWT } = require("../middleware/auth");

// Lấy header
router.get("/", headerController.getHeader);

// Cập nhật header
router.put("/", headerController.updateHeader);

module.exports = router;