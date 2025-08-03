const db = require('../db')

const Size = {
    getAllSizes: async () => {
        const [rows] = await db.query('SELECT * FROM sizes')
        return rows
    },
    addSize: async (name, width, height, depth) => {
        const [rows] = await db.query('INSERT INTO sizes (name, width, height, depth) VALUES (?,?,?,?)',[name,width,height,depth])
        return rows.insertId;
    },

    updateSize: async (id, name, width, height, depth) => {
        const [rows] = await db.query('UPDATE sizes SET name=?, width=?, height=?, depth=? WHERE id=?',[name, width, height, depth, id])
        return rows.affectedRows;
    },
    deleteSize: async (id) => {
        const [rows] = await db.query('DELETE FROM sizes WHERE id=?',[id])
        return rows.affectedRows;
    }
}

module.exports = Size;