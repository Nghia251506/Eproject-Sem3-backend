const Deal = require('../models/dealModel');

// Lấy deal
const getDeal = async (req, res) => {
  try {
    const deal = await Deal.getDeal();
    if (!deal) return res.status(404).json({ message: 'Không tìm thấy deal' });
    res.json(deal);
  } catch (error) {
    console.error('Lỗi khi lấy deal:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật hoặc thêm mới deal
const updateDeal = async (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ message: 'Thiếu nội dung' });
    }

    const result = await Deal.updateDeal(content);
    res.json({ message: 'Cập nhật deal thành công', result });
  } catch (error) {
    console.error('Lỗi khi cập nhật deal:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getDeal, updateDeal };
