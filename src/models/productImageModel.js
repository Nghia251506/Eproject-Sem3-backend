const db = require("../db");

const ProductImage = {
  getImagesByProductId: async (product_id) => {
    const sql = "SELECT * FROM product_images WHERE product_id = ? ORDER BY position";
    const [rows] = await db.query(sql, [product_id]);
    return rows;
  },

  addImage: async (product_id, image_url, position = 0) => {
    const sql = "INSERT INTO product_images (product_id, image_url, position) VALUES (?, ?, ?)";
    const [result] = await db.query(sql, [product_id, image_url, position]);
    return result.insertId;
  },

  updateImage: async (id, image_url, position) => {
    const sql = "UPDATE product_images SET image_url = ?, position = ? WHERE id = ?";
    const [result] = await db.query(sql, [image_url, position, id]);
    return result.affectedRows;
  },

  deleteImage: async (id) => {
    const sql = "DELETE FROM product_images WHERE id = ?";
    const [result] = await db.query(sql, [id]);
    return result.affectedRows;
  },
};

module.exports = ProductImage;
