const WoodColor = require('../models/woodColorModel');

// Get all wood colors
const getAllColors = async (req, res) => {
  try {
    const colors = await WoodColor.getAllColors();
    res.json(colors);
  } catch (error) {
    console.error('Lỗi khi lấy màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get wood color by id
const getColorById = async (req, res) => {
  try {
    const { id } = req.params;
    const color = await WoodColor.getColorById(id);
    if (!color) return res.status(404).json({ message: 'Không tìm thấy màu gỗ' });
    res.json(color);
  } catch (error) {
    console.error('Lỗi khi lấy màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get wood colors by category id
const getColorsByCategoryId = async (req, res) => {
  try {
    const { category_id } = req.params;
    const colors = await WoodColor.getColorsByCategoryId(category_id);
    res.json(colors);
  } catch (error) {
    console.error('Lỗi khi lấy màu gỗ theo danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create a new wood color
const createColor = async (req, res) => {
  try {
    const { image_url, category_id } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu thông tin màu gỗ' });
    const id = await WoodColor.createColor(image_url, category_id);
    res.status(201).json({ message: 'Tạo màu gỗ thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a wood color
const updateColor = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url, category_id } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu thông tin màu gỗ' });
    const affected = await WoodColor.updateColor(id, image_url, category_id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy màu gỗ' });
    res.json({ message: 'Cập nhật màu gỗ thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a wood color
const deleteColor = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await WoodColor.deleteColor(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy màu gỗ' });
    res.json({ message: 'Xóa màu gỗ thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa màu gỗ:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllColors,
  getColorById,
  getColorsByCategoryId,
  createColor,
  updateColor,
  deleteColor
};
