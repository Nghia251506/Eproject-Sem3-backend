const db = require('../db');

const WoodColorCategory = {
  // Get all wood color categories
  getAllCategories: async () => {
    const [rows] = await db.query('SELECT * FROM wood_color_categories');
    return rows;
  },

  // Get a category by id
  getCategoryById: async (id) => {
    const [rows] = await db.query('SELECT * FROM wood_color_categories WHERE id = ?', [id]);
    return rows[0];
  },

  // Create a new category
  createCategory: async (name) => {
    const [result] = await db.query('INSERT INTO wood_color_categories (name) VALUES (?)', [name]);
    return result.insertId;
  },

  // Update a category
  updateCategory: async (id, name) => {
    const [result] = await db.query('UPDATE wood_color_categories SET name = ? WHERE id = ?', [name, id]);
    return result.affectedRows;
  },

  // Delete a category
  deleteCategory: async (id) => {
    const [result] = await db.query('DELETE FROM wood_color_categories WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = WoodColorCategory;
