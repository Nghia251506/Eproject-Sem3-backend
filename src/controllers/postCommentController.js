const PostComment = require('../models/postCommentModel');

// Get comments by post ID
const getCommentsByPostId = async (req, res) => {
  try {
    const { post_id } = req.params;
    const comments = await PostComment.getCommentsByPostId(post_id);
    res.json(comments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get single comment by ID
const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await PostComment.getCommentById(id);
    if (!comment) return res.status(404).json({ message: 'Không tìm thấy comment' });
    res.json(comment);
  } catch (error) {
    console.error('Error fetching comment:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create new comment
const createComment = async (req, res) => {
  try {
    const { post_id, comment, name, email, phone } = req.body;
    if (!post_id || !comment || !name) return res.status(400).json({ message: 'Thiếu thông tin comment' });
    const id = await PostComment.createComment(post_id, comment, name, email, phone);
    res.status(201).json({ message: 'Tạo comment thành công', id });
  } catch (error) {
    console.error('Error creating comment:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update comment
const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment, name, email, phone } = req.body;
    if (!comment || !name) return res.status(400).json({ message: 'Thiếu thông tin comment' });
    const affected = await PostComment.updateComment(id, comment, name, email, phone);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy comment' });
    res.json({ message: 'Cập nhật comment thành công' });
  } catch (error) {
    console.error('Error updating comment:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete comment
const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await PostComment.deleteComment(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy comment' });
    res.json({ message: 'Xóa comment thành công' });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getCommentsByPostId,
  getCommentById,
  createComment,
  updateComment,
  deleteComment
};
