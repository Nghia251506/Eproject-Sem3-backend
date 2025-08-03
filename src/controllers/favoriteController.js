const Favorite = require("../models/favoriteModel");

const getAllFavorites = async (req, res) => {
  try {
    const result = await Favorite.getAllFavorites();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Lỗi khi lấy danh sách yêu thích",
      error: error.message,
    });
  }
};

const getProductFavorites = async (req, res) => {
  const { product_id } = req.params;
  try {
    const result = await Favorite.getProductFavorites(product_id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Lỗi khi lấy danh sách yêu thích",
      error: error.message,
    });
  }
};

// Thêm sản phẩm vào danh sách yêu thích
const addFavorite = async (req, res) => {
  const { product_id } = req.body;
  try {
    const newId = await Favorite.addFavorite(product_id);
    res.status(201).json({
      message: "Đã thêm vào danh sách yêu thích",
      id: newId,
    });
  } catch (error) {
    res.status(500).json({
      message: "Lỗi khi thêm vào danh sách yêu thích",
      error: error.message,
    });
  }
};

// Xóa sản phẩm khỏi danh sách yêu thích
const removeFavorite = async (req, res) => {
  const { product_id } = req.params;
  try {
    const result = await Favorite.removeFavorite(product_id);
    if (result > 0) {
      res.status(200).json({
        message: "Đã xóa khỏi danh sách yêu thích",
      });
    } else {
      res.status(404).json({
        message: "Không tìm thấy sản phẩm trong danh sách yêu thích",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Lỗi khi xóa khỏi danh sách yêu thích",
      error: error.message,
    });
  }
};

const getFavoritesByProductId = async (req, res) => {
  const { product_id } = req.params;
  try {
    const result = await Favorite.getFavoritesByProductId(product_id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Lỗi khi lấy danh sách yêu thích",
      error: error.message,
    });
  }
};


module.exports = {
  getAllFavorites,
  addFavorite,
  removeFavorite,
  getFavoritesByProductId,
  getProductFavorites,
};
