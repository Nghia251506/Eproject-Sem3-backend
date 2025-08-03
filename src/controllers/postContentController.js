const PostContent = require('../models/postContentModel');

// Get all contents for a post by post_id
const getContentsByPostId = async (req, res) => {
  try {
    const { post_id } = req.params;
    const contents = await PostContent.getContentsByPostId(post_id);
    res.json(contents);
  } catch (error) {
    console.error('Error fetching post contents:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get a single content by id
const getContentById = async (req, res) => {
  try {
    const { id } = req.params;
    const content = await PostContent.getContentById(id);
    if (!content) return res.status(404).json({ message: 'Không tìm thấy nội dung' });
    res.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create new content
const createContent = async (req, res) => {
  try {
    const { post_id, content } = req.body;
    if (!post_id || !content) return res.status(400).json({ message: 'Thiếu thông tin nội dung' });
    const id = await PostContent.createContent(post_id, content);
    res.status(201).json({ message: 'Tạo nội dung thành công', id });
  } catch (error) {
    console.error('Error creating content:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a content by id
const updateContent = async (req, res) => {
  try {
    const { post_id } = req.params;
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Thiếu nội dung' });
    const affected = await PostContent.updateContent(post_id, content);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy nội dung' });
    res.json({ message: 'Cập nhật nội dung thành công' });
  } catch (error) {
    console.error('Error updating content:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a content by id
const deleteContent = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await PostContent.deleteContent(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy nội dung' });
    res.json({ message: 'Xóa nội dung thành công' });
  } catch (error) {
    console.error('Error deleting content:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getContentsByPostId,
  getContentById,
  createContent,
  updateContent,
  deleteContent
};
