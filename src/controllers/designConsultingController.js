const DesignConsulting = require('../models/designConsultingModel');

// Lấy design consulting theo id
const getDesignConsulting = async (req, res) => {
  try {
    const designConsulting = await DesignConsulting.getDesignConsulting();
    if (!designConsulting) return res.status(404).json({ message: 'Không tìm thấy design consulting' });
    res.json(designConsulting);
  } catch (error) {
    console.error('Lỗi khi lấy design consulting:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật hoặc thêm mới design consulting
const updateDesignConsulting = async (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ message: 'Thiếu nội dung' });
    }

    const result = await DesignConsulting.updateDesignConsulting(content);
    res.json({ message: 'Cập nhật design consulting thành công', result });
  } catch (error) {
    console.error('Lỗi khi cập nhật design consulting:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getDesignConsulting, updateDesignConsulting };
