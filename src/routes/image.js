const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const imageController = require("../controllers/imageController");
const { authenticateJWT } = require("../middleware/auth");



router.post("/upload", authenticateJWT, upload.single("image"), imageController.uploadImage);

module.exports = router;
