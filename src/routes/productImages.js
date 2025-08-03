const express = require("express");
const router = express.Router();
const productImageController = require("../controllers/productImageController");

// Lấy hình ảnh của sản phẩm theo productId
router.get("/:product_id", productImageController.getImages);

// Thêm hình ảnh cho sản phẩm
router.post("/", productImageController.addImage);

// Cập nhật hình ảnh
router.put("/:id", productImageController.updateImage);

// Xóa hình ảnh
router.delete("/:id", productImageController.deleteImage);

module.exports = router;
