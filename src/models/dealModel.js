const db = require('../db');

const Deal = {
  // Lấy deal theo id
  getDeal: async () => {
    const [rows] = await db.query('SELECT * FROM deal WHERE id = 1');
    return rows[0] || null;
  },

  // Cập nhật hoặc thêm mới deal
  updateDeal: async (content) => {
    const [rows] = await db.query('SELECT * FROM deal WHERE id = 1');
    if (rows.length > 0) {
      await db.query(
        'UPDATE deal SET content = ? WHERE id = 1',
        [JSON.stringify(content)]
      );
      return { updated: true };
    } else {
      await db.query(
        'INSERT INTO deal (id, content) VALUES (?, ?)',
        [1, JSON.stringify(content)]
      );
      return { inserted: true };
    }
  }
};

module.exports = Deal;
