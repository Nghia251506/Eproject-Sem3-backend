const WoodColorCategory = require('../models/woodColorCategoryModel');

// Get all wood color categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await WoodColorCategory.getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error('Lỗi khi lấy danh mục màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get a category by id
const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await WoodColorCategory.getCategoryById(id);
    if (!category) return res.status(404).json({ message: 'Không tìm thấy danh mục màu gỗ' });
    res.json(category);
  } catch (error) {
    console.error('Lỗi khi lấy danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create a new category
const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Thiếu tên danh mục' });
    const id = await WoodColorCategory.createCategory(name);
    res.status(201).json({ message: 'Tạo danh mục thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a category
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Thiếu tên danh mục' });
    const affected = await WoodColorCategory.updateCategory(id, name);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy danh mục màu gỗ' });
    res.json({ message: 'Cập nhật danh mục thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a category
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await WoodColorCategory.deleteCategory(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy danh mục màu gỗ' });
    res.json({ message: 'Xóa danh mục thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
