const db = require("../db");

const ProductDetail = {
    getProductDetail: async (product_id) => {
        const sql = "SELECT * FROM products_detail WHERE product_id = ?";
        const [rows] = await db.query(sql, [product_id]);
        return rows;
    },
    
    // Thêm mới chi tiết sản phẩm
    createProductDetail: async (product_id, content) => {
        const sql = "INSERT INTO products_detail (product_id, content) VALUES (?, ?)";
        const [result] = await db.query(sql, [product_id, JSON.stringify(content)]);
        return result.insertId;
    },

    // Cập nhật chi tiết sản phẩm
    updateProductDetail: async (product_id, content) => {
        const sql = "UPDATE products_detail SET content = ? WHERE product_id = ?";
        const [result] = await db.query(sql, [JSON.stringify(content), product_id]);
        return result.affectedRows > 0;
    },

    // Xóa chi tiết sản phẩm
    deleteProductDetail: async (product_id) => {
        const sql = "DELETE FROM products_detail WHERE product_id = ?";
        const [result] = await db.query(sql, [product_id]);
        return result.affectedRows > 0;
    }
}

module.exports = ProductDetail;