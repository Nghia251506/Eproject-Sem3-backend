const db = require('../db');

class BannerProduct {
    static async getBanner() {
        const [rows] = await db.query('SELECT * FROM banner_product WHERE id = 1');
        return rows[0] || null;
    }

    static async updateBanner(data) {
        // Kiểm tra xem có bản ghi nào tồn tại chưa
        const [rows] = await db.query('SELECT id FROM banner_product WHERE id = 1');
        
        if (rows.length === 0) {
            // Nếu chưa có bản ghi nào, thực hiện insert
            const [result] = await db.query('INSERT INTO banner_product SET id = 1, ?', data);
            return result;
        } else {
            // Nếu đã có bản ghi, thực hiện update
            const [result] = await db.query('UPDATE banner_product SET ? WHERE id = 1', [data]);
            return result;
        }
    }
}

module.exports = BannerProduct;
