const db = require('../db');

const Footer = {
  // Get all footer entries
  getAllFooters: async () => {
    const [rows] = await db.query('SELECT id, title, content, link FROM footer');
    return rows;
  },

  // Update footer entry
  updateFooter: async (id, data) => {
    const [result] = await db.query(
      'UPDATE footer SET title = ?, content = ?, link = ? WHERE id = ?',
      [data.title, data.content, data.link || '', id]
    );
    return result.affectedRows;
  }
};

module.exports = Footer;
