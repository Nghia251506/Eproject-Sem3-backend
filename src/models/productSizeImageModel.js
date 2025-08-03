const db = require("../db");

const ProductSizeImage = {
  getImagesByProductSizeId: async (productSizeId) => {
    const sql = "SELECT * FROM product_size_images WHERE product_size_id = ?";
    const [rows] = await db.query(sql, [productSizeId]);
    return rows;
  },

  addImage: async (productSizeId, imageUrl) => {
    const sql = "INSERT INTO product_size_images (product_size_id, image_url) VALUES (?, ?)";
    const [result] = await db.query(sql, [productSizeId, imageUrl]);
    return result.insertId;
  },

  updateImage: async (id, imageUrl) => {
    const sql = "UPDATE product_size_images SET image_url = ? WHERE id = ?";
    const [result] = await db.query(sql, [imageUrl, id]);
    return result.affectedRows;
  },

  deleteImage: async (id) => {
    const sql = "DELETE FROM product_size_images WHERE id = ?";
    const [result] = await db.query(sql, [id]);
    return result.affectedRows;
  },
};

module.exports = ProductSizeImage;
