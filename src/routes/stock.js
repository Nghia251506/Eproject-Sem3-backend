const express = require("express");
const router = express.Router();
const stockController = require("../controllers/stockController");

// Lấy stock theo product_id
router.get("/:product_id", stockController.getStockByProductId);

// Thêm stock
router.post("/", stockController.addStock);

// Cập nhật stock
router.put("/:product_id", stockController.updateStockByProductId);

router.put("/:product_id/:product_size_id", stockController.updateStockByProductIdAndSizeId);

// Xóa stock
router.delete("/:id", stockController.deleteStock);

module.exports = router;
