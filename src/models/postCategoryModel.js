const db = require('../db');

const PostCategory = {
  getAllCategories: async () => {
    const [rows] = await db.query('SELECT * FROM post_categories');
    return rows;
  },

  getCategoryById: async (id) => {
    const [rows] = await db.query('SELECT * FROM post_categories WHERE id = ?', [id]);
    return rows[0];
  },

  createCategory: async (name, image_url) => {
    const [result] = await db.query(
      'INSERT INTO post_categories (name, image_url) VALUES (?, ?)',
      [name, image_url]
    );
    return result.insertId;
  },

  updateCategory: async (id, name, image_url) => {
    const [result] = await db.query(
      'UPDATE post_categories SET name = ?, image_url = ? WHERE id = ?',
      [name, image_url, id]
    );
    return result.affectedRows;
  },

  deleteCategory: async (id) => {
    const [result] = await db.query(
      'DELETE FROM post_categories WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = PostCategory;
