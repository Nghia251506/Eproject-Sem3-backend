const Theme = require('../models/themesModel');

// Lấy theme (id = 1)
const getTheme = async (req, res) => {
  try {
    const theme = await Theme.getTheme();
    if (!theme) return res.status(404).json({ message: 'Không tìm thấy theme' });
    res.json(theme);
  } catch (error) {
    console.error('Lỗi khi lấy theme:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật theme (id = 1)
const updateTheme = async (req, res) => {
  try {
    const { mau_chinh, mau_phu } = req.body;
    if (!mau_chinh || !mau_phu) {
      return res.status(400).json({ message: 'Thiếu thông tin màu sắc' });
    }
    const result = await Theme.updateTheme(mau_chinh, mau_phu);
    res.json({ message: 'Cập nhật theme thành công', result });
  } catch (error) {
    console.error('Lỗi khi cập nhật theme:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getTheme, updateTheme };
