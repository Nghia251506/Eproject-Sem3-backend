const db = require('../db');

const User = {
    getAllUsers: async () => {
        const [rows] = await db.query("SELECT  * FROM users");
        return rows;
    },
    getUserById: async (id) => {
        const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
        return rows[0];
    },
    getUserByEmail: async (email) => {
        const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        return rows[0];
    },
    addUser: async (name, email, password, role, created_at) => {
        const [result] = await db.query("INSERT INTO users (name, email, password, role, created_at) VALUES (?, ?, ?, ?, ?)", [name, email, password, role, created_at]);
        return result.insertId;
    },
    updateUser: async (id, name, email, password, role, updated_at) => {
        const [result] = await db.query("UPDATE users SET name = ?, email = ?, password = ?, role = ?, updated_at = ? WHERE id = ?", [name, email, password, role, updated_at, id]);
        return result.affectedRows;
    },
}
module.exports = User;