const db = require('../db');

const Statistics = {
  // Lấy tất cả thống kê
  getAllStatistics: async () => {
    const [rows] = await db.query('SELECT * FROM statistics');
    return rows;
  },

  // Thêm thống kê mới
  createStatistic: async (image_url, title) => {
    const [result] = await db.query(
      'INSERT INTO statistics (image_url, title) VALUES (?, ?)',
      [image_url, title]
    );
    return result.insertId;
  },

  // Cập nhật thống kê
  updateStatistic: async (id, image_url, title) => {
    const [result] = await db.query(
      'UPDATE statistics SET image_url = ?, title = ? WHERE id = ?',
      [image_url, title, id]
    );
    return result.affectedRows;
  },

  // Xóa thống kê
  deleteStatistic: async (id) => {
    const [result] = await db.query(
      'DELETE FROM statistics WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = Statistics;
