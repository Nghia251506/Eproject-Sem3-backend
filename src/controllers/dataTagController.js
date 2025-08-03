const DataTag = require('../models/dataTagModel');

// Get all data tags
const getAllDataTags = async (req, res) => {
  try {
    const items = await DataTag.getAllDataTags();
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy data tags:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get data tags by tag_id
const getDataTagsByTagId = async (req, res) => {
  try {
    const { tag_id } = req.params;
    const items = await DataTag.getDataTagsByTagId(tag_id);
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy data tags by tag:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get a single data tag by id
const getDataTagById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await DataTag.getDataTagById(id);
    if (!item) return res.status(404).json({ message: 'Không tìm thấy data tag' });
    res.json(item);
  } catch (error) {
    console.error('Lỗi khi lấy data tag:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create a new data tag
const createDataTag = async (req, res) => {
  try {
    const { tag_id, content } = req.body;
    if (!tag_id || !content) {
      return res.status(400).json({ message: 'Thiếu thông tin data tag' });
    }
    const id = await DataTag.createDataTag(tag_id, content);
    res.status(201).json({ message: 'Tạo data tag thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo data tag:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a data tag by id
const updateDataTag = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ message: 'Thiếu nội dung' });
    }
    const affected = await DataTag.updateDataTag(id, content);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy data tag' });
    }
    res.json({ message: 'Cập nhật data tag thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật data tag:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a data tag
const deleteDataTag = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await DataTag.deleteDataTag(id);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy data tag' });
    }
    res.json({ message: 'Xóa data tag thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa data tag:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllDataTags,
  getDataTagsByTagId,
  getDataTagById,
  createDataTag,
  updateDataTag,
  deleteDataTag
};
