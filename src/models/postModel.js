const db = require('../db')

const Post = {
    // Lấy tất cả bài viết
    getAllPosts: async () => {
        const [rows] = await db.query('SELECT * FROM posts');
        return rows;
    },

    getPostByCategoryId: async (category_id) => {
        const [rows] = await db.query('SELECT * FROM posts WHERE category_id = ?', [category_id]);
        return rows;
    },

    // Lấy bài viết theo id
    getPostById: async (id) => {
        const [rows] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);
        return rows[0];
    },

    // Tạo bài viết mới
    createPost: async (title, category_id, content, thumbnail_url) => {
        const [result] = await db.query(
            'INSERT INTO posts (title, category_id, content, thumbnail_url) VALUES (?, ?, ?, ?)',
            [title, category_id, content, thumbnail_url]
        );
        return result.insertId;
    },

    // Cập nhật bài viết
    updatePost: async (id, title, category_id, content, thumbnail_url) => {
        const [result] = await db.query(
            'UPDATE posts SET title = ?, category_id = ?, content = ?, thumbnail_url = ? WHERE id = ?',
            [title, category_id, content, thumbnail_url, id]
        );
        return result.affectedRows;
    },

    // Xóa bài viết
    deletePost: async (id) => {
        const [rows] = await db.query('DELETE FROM posts WHERE id =?', [id])
        return rows.affectedRows;
    }
}

module.exports = Post;