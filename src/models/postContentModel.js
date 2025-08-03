const db = require("../db");

const PostContent = {
  // Get all contents for a post
  getContentsByPostId: async (post_id) => {
    const [rows] = await db.query(
      "SELECT * FROM post_contents WHERE post_id = ?",
      [post_id]
    );
    return rows;
  },

  // Get a single content by id
  getContentById: async (id) => {
    const [rows] = await db.query("SELECT * FROM post_contents WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },

  // Create new content
  createContent: async (post_id, content) => {
    const jsonString = JSON.stringify(content); // Chuyển object -> string JSON
    const [result] = await db.query(
      "INSERT INTO post_contents (post_id, content) VALUES (?, ?)",
      [post_id, jsonString]
    );
    return result.insertId;
  },

  // Update content by id
  updateContent: async (post_id, content) => {
    const jsonString = JSON.stringify(content); // Chuyển object -> string JSON
    const [result] = await db.query(
      "UPDATE post_contents SET content = ? WHERE post_id = ?",
      [jsonString, post_id]
    );
    return result.affectedRows;
  },

  // Delete content by id
  deleteContent: async (id) => {
    const [result] = await db.query("DELETE FROM post_contents WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },
};

module.exports = PostContent;
