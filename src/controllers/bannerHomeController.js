const BannerHome = require('../models/bannerHomeModel');

// Get all banner homes
const getAllBannerHomes = async (req, res) => {
  try {
    const items = await BannerHome.getAllBannerHomes();
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy banner home:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Get a banner home by id
const getBannerHomeById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await BannerHome.getBannerHomeById(id);
    if (!item) return res.status(404).json({ message: 'Không tìm thấy banner home' });
    res.json(item);
  } catch (error) {
    console.error('Lỗi khi lấy banner home:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create a new banner home
const createBannerHome = async (req, res) => {
  try {
    const { image_url, link } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const id = await BannerHome.createBannerHome(image_url, link);
    res.status(201).json({ message: 'Tạo banner home thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo banner home:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a banner home
const updateBannerHome = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url, link } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const affected = await BannerHome.updateBannerHome(id, image_url, link);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy banner home' });
    res.json({ message: 'Cập nhật banner home thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật banner home:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a banner home
const deleteBannerHome = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await BannerHome.deleteBannerHome(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy banner home' });
    res.json({ message: 'Xóa banner home thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa banner home:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getAllBannerHomes, getBannerHomeById, createBannerHome, updateBannerHome, deleteBannerHome };
