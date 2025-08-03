const db = require('../db');

const DesignConsulting = {
  // Lấy design consulting theo id
  getDesignConsulting: async () => {
    const [rows] = await db.query('SELECT * FROM designConsulting WHERE id = 1');
    return rows[0] || null;
  },

  // Cập nhật hoặc thêm mới design consulting
  updateDesignConsulting: async (content) => {
    const [rows] = await db.query('SELECT * FROM designConsulting WHERE id = 1');
    if (rows.length > 0) {
      await db.query(
        'UPDATE designConsulting SET content = ? WHERE id = 1',
        [JSON.stringify(content)]
      );
      return { updated: true };
    } else {
      await db.query(
        'INSERT INTO designConsulting (id, content) VALUES (?, ?)',
        [1, JSON.stringify(content)]
      );
      return { inserted: true };
    }
  }
};

module.exports = DesignConsulting;
