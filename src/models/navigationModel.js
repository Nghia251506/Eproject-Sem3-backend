const db = require('../db');

class Navigation {
    static async getNavigation() {
        const [rows] = await db.query('SELECT * FROM navigation WHERE id = 1');
        return rows[0] || null;
    }

    static async updateNavigation(data) {
        // Kiểm tra xem có bản ghi nào tồn tại chưa
        const [rows] = await db.query('SELECT id FROM navigation WHERE id = 1');
        
        if (rows.length === 0) {
            // Nếu chưa có bản ghi nào, thực hiện insert
            const [result] = await db.query('INSERT INTO navigation SET id = 1, ?', data);
            return result;
        } else {
            // Nếu đã có bản ghi, thực hiện update
            const [result] = await db.query('UPDATE navigation SET ? WHERE id = 1', [data]);
            return result;
        }
    }
}

module.exports = Navigation;
