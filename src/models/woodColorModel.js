const db = require('../db');

const WoodColor = {
  // Get all wood colors
  getAllColors: async () => {
    const [rows] = await db.query(`
      SELECT 
        wc.id,
        wc.image_url,
        wc.category_id,
        wcc.name AS category_name
      FROM wood_colors wc
      LEFT JOIN wood_color_categories wcc ON wc.category_id = wcc.id
    `);
    return rows;
  },

  // Get a wood color by id
  getColorById: async (id) => {
    const [rows] = await db.query('SELECT * FROM wood_colors WHERE id = ?', [id]);
    return rows[0];
  },

  // Get wood colors by category id
  getColorsByCategoryId: async (category_id) => {
    const [rows] = await db.query('SELECT * FROM wood_colors WHERE category_id = ?', [category_id]);
    return rows;
  },

  // Create a new wood color
  createColor: async (image_url, category_id) => {
    const [result] = await db.query(
      'INSERT INTO wood_colors (image_url, category_id) VALUES (?, ?)',
      [image_url, category_id]
    );
    return result.insertId;
  },

  // Update a wood color
  updateColor: async (id, image_url, category_id) => {
    const [result] = await db.query(
      'UPDATE wood_colors SET image_url = ?, category_id = ? WHERE id = ?',
      [image_url, category_id, id]
    );
    return result.affectedRows;
  },

  // Delete a wood color
  deleteColor: async (id) => {
    const [result] = await db.query('DELETE FROM wood_colors WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = WoodColor;
