const db = require("../db");
const ProductSize = {
  getProductSizesByProductId: async (product_id) => {
    const [rows] = await db.query(
      `
        SELECT 
            ps.id,
            ps.product_id,
            ps.size,
            s.price,
            GROUP_CONCAT(psi.image_url) AS img
        FROM product_sizes ps
        LEFT JOIN stock s ON ps.id = s.product_size_id
        LEFT JOIN product_size_images psi ON ps.id = psi.product_size_id
        WHERE ps.product_id = ?
        GROUP BY ps.id, ps.product_id, ps.size, s.price
    `,
      [product_id]
    );
    return rows.map(row => ({
      id: row.id,
      product_id: row.product_id,
      size: row.size,
      price: parseFloat(row.price),
      img: row.img
    }));
  },

  addProductSize: async (product_id, size) => {
    const [rows] = await db.query(
      "INSERT INTO product_sizes (product_id, size) VALUES (?,?)",
      [product_id, size]
    );
    return rows.insertId;
  },

  updateProductSize: async (id, product_id, size) => {
    const [rows] = await db.query(
      "UPDATE product_sizes SET product_id =?, size =? WHERE id =?",
      [product_id, size, id]
    );
    return rows.affectedRows;
  },

  deleteProductSize: async (id) => {
    const [rows] = await db.query("DELETE FROM product_sizes WHERE id =?", [
      id,
    ]);
    return rows.affectedRows;
  },
};

module.exports = ProductSize;
