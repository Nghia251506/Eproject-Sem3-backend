const db = require('../db')

const Comment = {
    getAllComments: async () => {
        const [rows] = await db.query('SELECT * FROM comments')
        return rows
    },
    addComment: async (post_id, user_id, content) => {
        const [rows] = await db.query('INSERT INTO comments (post_id, user_id, content) VALUES (?,?,?)',[post_id, user_id, content])
        return rows.insertId;
    },

    updateComment: async (id, post_id, user_id, content) => {
        const [rows] = await db.query('UPDATE comments SET post_id=?, user_id=?, content=? WHERE id=?', [post_id, user_id, content, id])
        return rows.affectedRows;
    }
}

module.exports = Comment;