const RatingImage = require('../models/ratingImageModel');

// Lấy ảnh theo rating ID
const getImagesByRatingId = async (req, res) => {
  try {
    const { ratings_id } = req.params;
    const images = await RatingImage.getImagesByRatingId(ratings_id);
    res.json(images);
  } catch (error) {
    console.error('Lỗi khi lấy ảnh đánh giá:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Thêm ảnh cho đánh giá
const addRatingImage = async (req, res) => {
  try {
    const { ratings_id, image_url } = req.body;
    if (!ratings_id || !image_url) {
      return res.status(400).json({ message: 'Thiếu thông tin ảnh đánh giá' });
    }
    const id = await RatingImage.addRatingImage(ratings_id, image_url);
    res.status(201).json({ message: 'Thêm ảnh đánh giá thành công', id });
  } catch (error) {
    console.error('Lỗi khi thêm ảnh đánh giá:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật ảnh đánh giá
const updateRatingImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url } = req.body;
    if (!image_url) {
      return res.status(400).json({ message: 'Thiếu thông tin ảnh' });
    }
    const affected = await RatingImage.updateRatingImage(id, image_url);
    if (affected === 0) {
      return res.status(404).json({ message: 'Không tìm thấy ảnh đánh giá' });
    }
    res.json({ message: 'Cập nhật ảnh đánh giá thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật ảnh đánh giá:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa ảnh đánh giá
const deleteRatingImage = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await RatingImage.deleteRatingImage(id);
    if (affected === 0) {
      return res.status(404).json({ message: 'Không tìm thấy ảnh đánh giá' });
    }
    res.json({ message: 'Xóa ảnh đánh giá thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa ảnh đánh giá:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getImagesByRatingId,
  addRatingImage,
  updateRatingImage,
  deleteRatingImage
};
