const db = require('../db')

const Tag = {
    getAllTags: async () => {
        const [rows] = await db.query('SELECT * FROM tag')
        return rows
    },
    addTag: async (title) => {
        const [rows] = await db.query('INSERT INTO tag (title) VALUES (?)', [title])
        return rows.insertId;
    },
    updateTag: async (id, title) => {
        const [rows] = await db.query('UPDATE tag SET title = ? WHERE id = ?', [title, id])
        return rows.affectedRows;
    },
    deleteTag: async (id) => {
        const [rows] = await db.query('DELETE FROM tag WHERE id = ?', [id])
        return rows.affectedRows;
    }
}

module.exports = Tag;