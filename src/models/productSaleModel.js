const db = require('../db');

class ProductSale {
    static async getProductSale() {
        const [rows] = await db.query('SELECT * FROM product_sale WHERE id = 1');
        return rows[0] || null;
    }

    static async updateProductSale(data) {
        const [rows] = await db.query('SELECT id FROM product_sale WHERE id = 1');
        
        if (rows.length === 0) {
            const [result] = await db.query('INSERT INTO product_sale SET id = 1, ?', data);
            return result;
        } else {
            const [result] = await db.query('UPDATE product_sale SET ? WHERE id = 1', data);
            return result;
        }
    }
}

module.exports = ProductSale;
