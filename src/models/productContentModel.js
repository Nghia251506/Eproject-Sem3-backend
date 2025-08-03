const db = require('../db');

const ProductContent = {
  // Lấy product content theo id
  getAllProductContent: async () => {
    const [rows] = await db.query('SELECT * FROM product_content ORDER BY id ASC');
    return rows;
  }, 

  // Cập nhật hoặc thêm mới product content
  saveStructuredContent: async (title, features) => {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();
  
      // Lưu title vào id = 1
      const [row] = await conn.query('SELECT * FROM product_content WHERE id = 1');
      if (row.length > 0) {
        await conn.query('UPDATE product_content SET content = ? WHERE id = 1', [title]);
      } else {
        await conn.query('INSERT INTO product_content (id, content) VALUES (1, ?)', [title]);
      }
  
      // Xoá các dòng features cũ (id > 1)
      await conn.query('DELETE FROM product_content WHERE id > 1');
  
      // Thêm lại features với id tăng dần từ 2
      let id = 2;
      for (const feature of features) {
        await conn.query('INSERT INTO product_content (id, content) VALUES (?, ?)', [id, feature]);
        id++;
      }
  
      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  // Xóa product content
  deleteProductContent: async (id) => {
    await db.query('DELETE FROM product_content WHERE id = ?', [id]);
    return { deleted: true };
  }
};

module.exports = ProductContent;
