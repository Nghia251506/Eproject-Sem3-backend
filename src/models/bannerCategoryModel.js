const db = require('../db');

const BannerCategory = {
  getAllBannerCategories: async () => {
    const [rows] = await db.query('SELECT * FROM bannerCategory');
    return rows;
  },

  getBannerCategoryById: async (id) => {
    const [rows] = await db.query('SELECT * FROM bannerCategory WHERE id = ?', [id]);
    return rows[0];
  },

  getBannerCategoryByCategoryId: async (category_id) => {
    const [rows] = await db.query('SELECT * FROM bannerCategory WHERE category_id = ?', [category_id]);
    return rows[0];
  },

  createBannerCategory: async (image_url, category_id) => {
    const [result] = await db.query(
      'INSERT INTO bannerCategory (image_url, category_id) VALUES (?, ?)',
      [image_url, category_id]
    );
    return result.insertId;
  },

  updateBannerCategory: async (id, image_url) => {
    const [result] = await db.query(
      'UPDATE bannerCategory SET image_url = ? WHERE id = ?',
      [image_url, id]
    );
    return result.affectedRows;
  },

  deleteBannerCategory: async (id) => {
    const [result] = await db.query('DELETE FROM bannerCategory WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = BannerCategory;
