const db = require('../db');

const FooterLogo = {
  // Lấy footer logo theo id
  getFooterLogo: async () => {
    const [rows] = await db.query('SELECT * FROM footer_logo WHERE id = 1');
    return rows[0] || null;
  },

  // Cập nhật hoặc thêm mới footer logo
  updateFooterLogo: async (image_url) => {
    const [rows] = await db.query('SELECT * FROM footer_logo WHERE id = 1');
    if (rows.length > 0) {
      await db.query(
        'UPDATE footer_logo SET image_url = ? WHERE id = 1',
        [image_url]
      );
      return { updated: true };
    } else {
      await db.query(
        'INSERT INTO footer_logo (id, image_url) VALUES (?, ?)',
        [1, image_url]
      );
      return { inserted: true };
    }
  }
};

module.exports = FooterLogo;
