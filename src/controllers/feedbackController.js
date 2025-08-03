const Feedback = require('../models/feedbackModel');

// Get all feedbacks
const getAllFeedbacks = async (req, res) => {
  try {
    const items = await Feedback.getAllFeedbacks();
    res.json(items);
  } catch (error) {
    console.error('Lỗi khi lấy feedbacks:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Create a new feedback
const createFeedback = async (req, res) => {
  try {
    const { image_url } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const id = await Feedback.createFeedback(image_url);
    res.status(201).json({ message: 'Tạo feedback thành công', id });
  } catch (error) {
    console.error('Lỗi khi tạo feedback:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Update a feedback
const updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { image_url } = req.body;
    if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });
    const affected = await Feedback.updateFeedback(id, image_url);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy feedback' });
    res.json({ message: 'Cập nhật feedback thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật feedback:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Delete a feedback
const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await Feedback.deleteFeedback(id);
    if (!affected) return res.status(404).json({ message: 'Không tìm thấy feedback' });
    res.json({ message: 'Xóa feedback thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa feedback:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllFeedbacks,
  createFeedback,
  updateFeedback,
  deleteFeedback
};
