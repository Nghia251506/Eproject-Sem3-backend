const db = require("../db");

const Favorite = {

    getAllFavorites: async () => {
        const [rows] = await db.query('SELECT * FROM favorites');
        return rows;
    },

    getProductFavorites: async (product_id) => {
        const [rows] = await db.query('SELECT * FROM favorites WHERE product_id = ?', [product_id]);
        return rows;
    },

    getFavoritesByProductId: async (product_id) => {
        const [rows] = await db.query('SELECT COUNT(*) AS count FROM favorites WHERE product_id = ?', [product_id]);
        return rows[0];
    },
    addFavorite: async (product_id) => {
        const sql = "INSERT INTO favorites (product_id) VALUES (?)";
        const [result] = await db.query(sql, [product_id]);
        return result.insertId;
    },

    removeFavorite: async (product_id) => {
        const sql = "DELETE FROM favorites WHERE product_id = ?";
        const [result] = await db.query(sql, [product_id]);
        return result.affectedRows;
    }
}

module.exports = Favorite;