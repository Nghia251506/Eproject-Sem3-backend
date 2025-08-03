const db = require('../db');

const PostComment = {
  // Get comments by post ID
  getCommentsByPostId: async (post_id) => {
    const [rows] = await db.query('SELECT * FROM post_comments WHERE post_id = ?', [post_id]);
    return rows;
  },

  // Get single comment by ID
  getCommentById: async (id) => {
    const [rows] = await db.query('SELECT * FROM post_comments WHERE id = ?', [id]);
    return rows[0];
  },

  // Create new comment
  createComment: async (post_id, comment, name, email, phone) => {
    const [result] = await db.query(
      'INSERT INTO post_comments (post_id, comment, name, email, phone) VALUES (?, ?, ?, ?, ?)',
      [post_id, comment, name, email, phone]
    );
    return result.insertId;
  },

  // Update comment
  updateComment: async (id, comment, name, email, phone) => {
    const [result] = await db.query(
      'UPDATE post_comments SET comment = ?, name = ?, email = ?, phone = ? WHERE id = ?',
      [comment, name, email, phone, id]
    );
    return result.affectedRows;
  },

  // Delete comment
  deleteComment: async (id) => {
    const [result] = await db.query('DELETE FROM post_comments WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = PostComment;
