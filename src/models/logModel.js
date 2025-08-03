const db = require('../db')

const Log = {
    getAllLogs: async () => {
        const [rows] = await db.query('SELECT * FROM logs')
        return rows
    },
    addLog: async (user_id, action, ip_address) => {
        const [rows] = await db.query('INSERT INTO logs (user_id, action, ip_address) VALUES (?,?)',[user_id, action, ip_address])
        return rows.insertId;
    },
    updateLog: async (id, user_id, action, ip_address, timestamp) => {
        const [rows] = await db.query('UPDATE logs SET user_id=?, action=?, ip_address=? WHERE id=?', [user_id, action, ip_address, id])
        return rows.affectedRows;
    },
    deleteLog: async (id) => {
        const [rows] = await db.query('DELETE FROM logs WHERE id=?',[id])
        return rows.affectedRows;
    }
}

module.exports = Log;