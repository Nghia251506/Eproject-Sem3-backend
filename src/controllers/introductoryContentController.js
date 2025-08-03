const IntroductoryContent = require('../models/introductoryContentModel');

// Lấy introductory content
const getIntroductoryContent = async (req, res) => {
  try {
    const content = await IntroductoryContent.getIntroductoryContent();
    res.json(content);
  } catch (error) {
    console.error('Lỗi khi lấy nội dung giới thiệu:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật hoặc thêm mới introductory content
const updateIntroductoryContent = async (req, res) => {
  try {
    const { link_youtube, content } = req.body;
    
    if (!link_youtube || !content) {
      return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
    }

    const result = await IntroductoryContent.updateIntroductoryContent(link_youtube, content);
    res.json({ message: 'Cập nhật nội dung giới thiệu thành công', result });
  } catch (error) {
    console.error('Lỗi khi cập nhật nội dung giới thiệu:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = { getIntroductoryContent, updateIntroductoryContent };
