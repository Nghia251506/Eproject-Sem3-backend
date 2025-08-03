const db = require('../db');

const Feedback = {
  // Lấy tất cả feedback
  getAllFeedbacks: async () => {
    const [rows] = await db.query('SELECT * FROM feedbacks');
    return rows;
  },

  // Thêm feedback mới
  createFeedback: async (image_url) => {
    const [result] = await db.query(
      'INSERT INTO feedbacks (image_url) VALUES (?)',
      [image_url]
    );
    return result.insertId;
  },

  // Cập nhật feedback
  updateFeedback: async (id, image_url) => {
    const [result] = await db.query(
      'UPDATE feedbacks SET image_url = ? WHERE id = ?',
      [image_url, id]
    );
    return result.affectedRows;
  },

  // Xóa feedback
  deleteFeedback: async (id) => {
    const [result] = await db.query(
      'DELETE FROM feedbacks WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = Feedback;
