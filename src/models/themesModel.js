const db = require('../db');

const Theme = {
  // Lấy theme (id=1)
  getTheme: async () => {
    const [rows] = await db.query('SELECT * FROM themes WHERE id = 1');
    return rows[0] || null;
  },

  // Cập nhật hoặc thêm theme (id=1)
  updateTheme: async (mau_chinh, mau_phu) => {
    const [rows] = await db.query('SELECT * FROM themes WHERE id = 1');
    if (rows.length > 0) {
      await db.query(
        'UPDATE themes SET mau_chinh = ?, mau_phu = ? WHERE id = 1',
        [mau_chinh, mau_phu]
      );
      return { updated: true };
    } else {
      await db.query(
        'INSERT INTO themes (id, mau_chinh, mau_phu) VALUES (1, ?, ?)',
        [mau_chinh, mau_phu]
      );
      return { inserted: true };
    }
  }
};

module.exports = Theme;
