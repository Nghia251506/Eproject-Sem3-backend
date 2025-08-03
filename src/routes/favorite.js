const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");

// Lấy tất cả danh sách yêu thích
router.get("/", favoriteController.getAllFavorites);

// Lấy số lượng yêu thích
router.get("/count/:product_id", favoriteController.getFavoritesByProductId);

// Thêm sản phẩm vào danh sách yêu thích
router.post("/", favoriteController.addFavorite);

// Xóa sản phẩm khỏi danh sách yêu thích
router.delete("/:product_id", favoriteController.removeFavorite);

module.exports = router;
