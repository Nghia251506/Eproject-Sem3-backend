const db = require('../db')

const Media = {
    getMedia: async (id) => {
        const [rows] = await db.query('SELECT * FROM media WHERE id =?', [id])
        return rows[0];
    },
    addMedia: async (url, type, product_id, user_id, post_id) => {
        const [rows] = await db.query('INSERT INTO media (url, type, product_id, user_id, post_id) VALUES (?,?,?,?,?)',[url, type, product_id, user_id, post_id])
        return rows.insertId;
    },
    updateMedia: async (id, url, type, product_id, user_id, post_id) => {
        const [rows] = await db.query('UPDATE media SET url=?, type=?, product_id=?, user_id=?, post_id=? WHERE id=?', [url, type, product_id, user_id, post_id, id])
        return rows.affectedRows;
    },
    deleteMedia: async (id) => {
        const [rows] = await db.query('DELETE FROM media WHERE id =?', [id])
        return rows.affectedRows;
    }
}

module.exports = Media;