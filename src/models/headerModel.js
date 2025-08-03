const db = require('../db');

const Header = {
    getHeader: async () => {
        const [rows] = await db.query('SELECT * FROM headers WHERE id = 1');
        return rows[0] || null;
    },
    updateHeader: async (header) => {
        // Check if id 1 exists
        const [rows] = await db.query('SELECT * FROM headers WHERE id = 1');
        if (rows.length > 0) {
            // Update only main_logo and sub_logo
            const [result] = await db.query(
                'UPDATE headers SET main_logo = ?, sub_logo = ?, hotline = ? WHERE id = 1',
                [header.main_logo, header.sub_logo, header.hotline]
            );
            return { updated: true };
        } else {
            // Insert new with id = 1
            const headerWithId = { id: 1, ...header };
            const [result] = await db.query('INSERT INTO headers SET ?', [headerWithId]);
            return { inserted: true };
        }
    }
}

module.exports = Header;
