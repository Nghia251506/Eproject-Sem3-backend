const Rating = require("../models/ratingModel");

// Thêm đánh giá mới
const createRating = async (req, res) => {
  try {
    const { product_id, rating, comment, title } = req.body;
    if (!product_id || rating == null || !comment) {
      return res.status(400).json({ message: "Thiếu thông tin đánh giá" });
    }
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating phải từ 1 đến 5" });
    }
    const newId = await Rating.createRating(product_id, rating, comment, title);
    res.status(201).json({ message: "Đánh giá thành công", id: newId });
  } catch (error) {
    console.error("Lỗi khi tạo đánh giá:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy đánh giá của sản phẩm
const getProductRatings = async (req, res) => {
  try {
    const { product_id } = req.params;
    const ratings = await Rating.getProductRatings(product_id);
    res.json(ratings);
  } catch (error) {
    console.error("Lỗi khi lấy đánh giá:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy điểm trung bình và tổng đánh giá
const getAverageRating = async (req, res) => {
  try {
    const { product_id } = req.params;
    const avg = await Rating.getAverageRating(product_id);
    res.json(avg);
  } catch (error) {
    console.error("Lỗi khi lấy điểm trung bình:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Cập nhật đánh giá
const updateRating = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { id } = req.params;
    const updated = await Rating.updateRating(id, rating, comment);
    if (!updated) return res.status(404).json({ message: "Không tìm thấy đánh giá" });
    res.json({ message: "Cập nhật đánh giá thành công" });
  } catch (error) {
    console.error("Lỗi khi cập nhật đánh giá:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa đánh giá
const deleteRating = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Rating.deleteRating(id);
    if (!deleted) return res.status(404).json({ message: "Không tìm thấy đánh giá" });
    res.json({ message: "Xóa đánh giá thành công" });
  } catch (error) {
    console.error("Lỗi khi xóa đánh giá:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  createRating,
  getProductRatings,
  getAverageRating,
  updateRating,
  deleteRating
};
