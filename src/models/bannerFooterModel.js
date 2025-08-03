const db = require('../db');

const BannerFooter = {
  // Lấy tất cả banner footer
  getAllBannerFooters: async () => {
    const [rows] = await db.query('SELECT * FROM bannersFooter');
    return rows;
  },

  // Thêm banner footer mới
  createBannerFooter: async (image_url) => {
    const [result] = await db.query(
      'INSERT INTO bannersFooter (image_url) VALUES (?)',
      [image_url]
    );
    return result.insertId;
  },

  // Cập nhật banner footer
  updateBannerFooter: async (id, image_url) => {
    const [result] = await db.query(
      'UPDATE bannersFooter SET image_url = ? WHERE id = ?',
      [image_url, id]
    );
    return result.affectedRows;
  },

  // Xóa banner footer
  deleteBannerFooter: async (id) => {
    const [result] = await db.query(
      'DELETE FROM bannersFooter WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = BannerFooter;
