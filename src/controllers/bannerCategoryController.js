const BannerCategory = require('../models/bannerCategoryModel');

// Get all banner categories
const getAllBannerCategories = async (req, res) => {
  try {
    const items = await BannerCategory.getAllBannerCategories();
    res.json(items);
  } catch (error) {
    console.error('Error fetching banner categories:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get banner category by category id
const getBannerCategoryByCategoryId = async (req, res) => {
  try {
    const { category_id } = req.params;
    const items = await BannerCategory.getBannerCategoryByCategoryId(category_id);
    res.json(items);
  } catch (error) {
    console.error('Error fetching banner categories by category id:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get banner category by id
const getBannerCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await BannerCategory.getBannerCategoryById(id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (error) {
    console.error('Error fetching banner category:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new banner category
const createBannerCategory = async (req, res) => {
  try {
    const { image_url, category_id } = req.body;
    if (!image_url || !category_id) return res.status(400).json({ message: 'Missing data' });
    const id = await BannerCategory.createBannerCategory(image_url, category_id);
    res.status(201).json({ message: 'Created', id });
  } catch (error) {
    console.error('Error creating banner category:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update banner category
const updateBannerCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Missing data' });
    const affected = await BannerCategory.updateBannerCategory(id, image_url);
    if (!affected) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Updated' });
  } catch (error) {
    console.error('Error updating banner category:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete banner category
const deleteBannerCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await BannerCategory.deleteBannerCategory(id);
    if (!affected) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Error deleting banner category:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllBannerCategories, getBannerCategoryById, createBannerCategory, updateBannerCategory, deleteBannerCategory, getBannerCategoryByCategoryId };
