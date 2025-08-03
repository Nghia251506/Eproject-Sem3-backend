const Post = require('../models/postModel');

// Lấy tất cả bài viết
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.json(posts);
  } catch (error) {
    console.error('Lỗi khi lấy bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

const getPostByCategoryId = async (req, res) => {
  try {
    const { category_id } = req.params;
    const posts = await Post.getPostByCategoryId(category_id);
    res.json(posts);
  } catch (error) {
    console.error('Lỗi khi lấy bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy bài viết theo id
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.getPostById(id);
    if (!post) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }
    res.json(post);
  } catch (error) {
    console.error('Lỗi khi lấy bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo bài viết mới
const createPost = async (req, res) => {
  try {
    const { title, category_id, content, thumbnail_url } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Thiếu thông tin bài viết' });
    }
    const id = await Post.createPost(title, category_id, content, thumbnail_url);
    res.status(201).json({ message: 'Tạo bài viết thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật bài viết
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category_id, content, thumbnail_url } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Thiếu thông tin bài viết' });
    }
    const affected = await Post.updatePost(id, title, category_id, content, thumbnail_url);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }
    res.json({ message: 'Cập nhật bài viết thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa bài viết
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await Post.deletePost(id);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy bài viết' });
    }
    res.json({ message: 'Xóa bài viết thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllPosts,
  getPostByCategoryId,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
