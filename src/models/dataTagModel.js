const db = require('../db');

const DataTag = {
  // Get all data tags
  getAllDataTags: async () => {
    const [rows] = await db.query('SELECT * FROM data_tag');
    return rows;
  },

  // Get data tags by tag_id
  getDataTagsByTagId: async (tag_id) => {
    const [rows] = await db.query('SELECT * FROM data_tag WHERE tag_id = ?', [tag_id]);
    return rows;
  },

  // Get single data tag by id
  getDataTagById: async (id) => {
    const [rows] = await db.query('SELECT * FROM data_tag WHERE id = ?', [id]);
    return rows[0];
  },

  // Create new data tag
  createDataTag: async (tag_id, content) => {
    const [result] = await db.query(
      'INSERT INTO data_tag (tag_id, content) VALUES (?, ?)',
      [tag_id, content]
    );
    return result.insertId;
  },

  // Update data tag by id
  updateDataTag: async (id, content) => {
    const [result] = await db.query(
      'UPDATE data_tag SET content = ? WHERE id = ?',
      [content, id]
    );
    return result.affectedRows;
  },

  // Delete data tag by id
  deleteDataTag: async (id) => {
    const [result] = await db.query('DELETE FROM data_tag WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = DataTag;
