const db = require("../db");

const BestSellerProducts = {
  // Lấy danh sách bestseller product (có ảnh đầu tiên của product)
  getAllBestSellerProducts: async () => {
    const [rows] = await db.execute(`
      SELECT
        bsp.id AS bestseller_id,
        p.id AS product_id,
        p.name AS product_name,
        img.image_url,
        bsp.display_order
      FROM best_sellers_products bsp
      JOIN products p ON p.id = bsp.product_id
      LEFT JOIN product_images img
        ON img.product_id = p.id
        AND img.position = (
          SELECT MIN(position)
          FROM product_images
          WHERE product_id = p.id
        )
      ORDER BY bsp.display_order ASC
    `);
    return rows;
  },

  // Thêm product vào bestseller (với display_order = 0, đẩy các sản phẩm cũ xuống)
  addBestSellerProduct: async (product_id) => {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      await conn.execute(`
        UPDATE best_sellers_products
        SET display_order = display_order + 1
      `);

      await conn.execute(`
        INSERT INTO best_sellers_products (product_id, display_order)
        VALUES (?, 0)
      `, [product_id]);

      await conn.commit();
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      conn.release();
    }
  },

  // Xoá sản phẩm khỏi danh sách bestseller
  deleteBestSellerProduct: async (product_id) => {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      // Lấy thứ tự của product trước khi xoá
      const [[product]] = await conn.execute(
        'SELECT display_order FROM best_sellers_products WHERE product_id = ?',
        [product_id]
      );

      if (!product) throw new Error('Product not found in bestseller');

      const deletedOrder = product.display_order;

      // Xoá sản phẩm
      await conn.execute(
        'DELETE FROM best_sellers_products WHERE product_id = ?',
        [product_id]
      );

      // Giảm display_order của các sản phẩm còn lại
      await conn.execute(
        'UPDATE best_sellers_products SET display_order = display_order - 1 WHERE display_order > ?',
        [deletedOrder]
      );

      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  // Cập nhật vị trí hiển thị (display_order) của sản phẩm
  updateDisplayOrder: async (product_id, newOrder) => {
    await db.execute(`
      UPDATE best_sellers_products
      SET display_order = ?
      WHERE product_id = ?
    `, [newOrder, product_id]);
  }
};

module.exports = BestSellerProducts;
