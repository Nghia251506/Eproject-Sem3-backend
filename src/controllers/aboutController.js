const About = require('../models/aboutModel');

// Get all abouts
const getAllAbouts = async (req, res) => {
    try {
        const abouts = await About.getAllAbouts();
        res.json(abouts);
    } catch (error) {
        console.error('Error fetching abouts:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Cập nhật hoặc thêm theme (id=1)
const updateAbout = async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: 'Thiếu thông tin về about' });
        }
        const affected = await About.updateAbout(title, content);
        res.json({ message: 'Cập nhật about thành công' });
    } catch (error) {
        console.error('Lỗi khi cập nhật about:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getAllAbouts,
    updateAbout
};
