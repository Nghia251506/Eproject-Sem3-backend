const Statistics = require('../models/statisticsModel');

// Lấy tất cả thống kê
const getAllStatistics = async (req, res) => {
  try {
    const items = await Statistics.getAllStatistics();
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy thống kê:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo thống kê mới
const createStatistic = async (req, res) => {
  try {
    const { image_url, title } = req.body;
    if (!image_url || !title) {
      return res.status(400).json({ message: 'Thiếu thông tin thống kê' });
    }
    const id = await Statistics.createStatistic(image_url, title);
    res.status(201).json({ message: 'Tạo thống kê thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo thống kê:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật thống kê
const updateStatistic = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url, title } = req.body;
    if (!image_url || !title) {
      return res.status(400).json({ message: 'Thiếu thông tin thống kê' });
    }
    const affected = await Statistics.updateStatistic(id, image_url, title);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy thống kê' });
    }
    res.json({ message: 'Cập nhật thống kê thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật thống kê:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa thống kê
const deleteStatistic = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await Statistics.deleteStatistic(id);
    if (!affected) {
      return res.status(404).json({ message: 'Không tìm thấy thống kê' });
    }
    res.json({ message: 'Xóa thống kê thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa thống kê:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllStatistics,
  createStatistic,
  updateStatistic,
  deleteStatistic
};
