const FooterLogo = require('../models/footerLogoModel');

// Lấy footer logo
const getFooterLogo = async (req, res) => {
  try {
    const footerLogo = await FooterLogo.getFooterLogo();
    if (!footerLogo) return res.status(404).json({ message: 'Không tìm thấy footer logo' });
    res.json(footerLogo);
  } catch (error) {
    console.error('Lỗi khi lấy footer logo:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật hoặc thêm mới footer logo
const updateFooterLogo = async (req, res) => {
  try {
    const { image_url } = req.body;
    
    if (!image_url) {
      return res.status(400).json({ message: 'Thiếu URL hình ảnh' });
    }

    const result = await FooterLogo.updateFooterLogo(image_url);
    res.json({ message: 'Cập nhật footer logo thành công', result });
  } catch (error) {
    console.error('Lỗi khi cập nhật footer logo:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getFooterLogo, updateFooterLogo };
