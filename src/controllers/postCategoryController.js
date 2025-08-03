const PostCategory = require('../models/postCategoryModel');

// Lấy tất cả thể loại bài viết
const getAllCategories = async (req, res) => {
  try {
    const categories = await PostCategory.getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error('Lỗi khi lấy thể loại bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy thể loại theo id
const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await PostCategory.getCategoryById(id);
    if (!category) return res.status(404).json({ message: 'Không tìm thấy thể loại bài viết' });
    res.json(category);
  } catch (error) {
    console.error('Lỗi khi lấy thể loại bài viết:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo thể loại mới
const createCategory = async (req, res) => {
  try {
    const { name, image_url } = req.body;
    if (!name) return res.status(400).json({ message: 'Thiếu tên thể loại' });
    const id = await PostCategory.createCategory(name, image_url);
    res.status(201).json({ message: 'Tạo thể loại thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo thể loại:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật thể loại
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image_url } = req.body;
    if (!name) return res.status(400).json({ message: 'Thiếu tên thể loại' });
    const affected = await PostCategory.updateCategory(id, name, image_url);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy thể loại' });
    res.json({ message: 'Cập nhật thể loại thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật thể loại:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa thể loại
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await PostCategory.deleteCategory(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy thể loại' });
    res.json({ message: 'Xóa thể loại thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa thể loại:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
