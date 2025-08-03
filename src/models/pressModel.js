const db = require('../db');

const Press = {
  // Get all press entries
  getAllPresses: async () => {
    const [rows] = await db.query('SELECT * FROM press');
    return rows;
  },

  // Get a press entry by ID
  getPressById: async (id) => {
    const [rows] = await db.query('SELECT * FROM press WHERE id = ?', [id]);
    return rows[0];
  },

  // Create a new press entry
  createPress: async (link, img) => {
    const [result] = await db.query('INSERT INTO press (link, img) VALUES (?, ?)', [link, img]);
    return result.insertId;
  },

  // Update a press entry
  updatePress: async (id, link, img) => {
    const [result] = await db.query('UPDATE press SET link = ?, img = ? WHERE id = ?', [link, img, id]);
    return result.affectedRows;
  },

  // Delete a press entry
  deletePress: async (id) => {
    const [result] = await db.query('DELETE FROM press WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Press;
