const BannerFooter = require('../models/bannerFooterModel');

// Lấy tất cả banner footer
const getAllBannerFooters = async (req, res) => {
  try {
    const items = await BannerFooter.getAllBannerFooters();
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy banner footer:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Thêm banner footer
const createBannerFooter = async (req, res) => {
  try {
    const { image_url } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const id = await BannerFooter.createBannerFooter(image_url);
    res.status(201).json({ message: 'Tạo banner footer thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo banner footer:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật banner footer
const updateBannerFooter = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const affected = await BannerFooter.updateBannerFooter(id, image_url);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy banner footer' });
    res.json({ message: 'Cập nhật banner footer thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật banner footer:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa banner footer
const deleteBannerFooter = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await BannerFooter.deleteBannerFooter(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy banner footer' });
    res.json({ message: 'Xóa banner footer thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa banner footer:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllBannerFooters,
  createBannerFooter,
  updateBannerFooter,
  deleteBannerFooter
};
