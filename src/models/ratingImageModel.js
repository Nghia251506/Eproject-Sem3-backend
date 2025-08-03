const db = require('../db');

const RatingImage = {
  // Lấy ảnh theo ratings_id
  getImagesByRatingId: async (ratingsId) => {
    const [rows] = await db.query(
      'SELECT * FROM ratings_images WHERE ratings_id = ?',
      [ratingsId]
    );
    return rows;
  },

  // Thêm ảnh cho đánh giá
  addRatingImage: async (ratings_id, image_url) => {
    const [result] = await db.query(
      'INSERT INTO ratings_images (ratings_id, image_url) VALUES (?, ?)',
      [ratings_id, image_url]
    );
    return result.insertId;
  },

  // Cập nhật ảnh đánh giá
  updateRatingImage: async (id, image_url) => {
    const [result] = await db.query(
      'UPDATE ratings_images SET image_url = ? WHERE id = ?',
      [image_url, id]
    );
    return result.affectedRows;
  },

  // Xóa ảnh đánh giá
  deleteRatingImage: async (id) => {
    const [result] = await db.query(
      'DELETE FROM ratings_images WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = RatingImage;
