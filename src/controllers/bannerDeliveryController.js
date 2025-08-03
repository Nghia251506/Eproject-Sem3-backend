const BannerDelivery = require('../models/bannerDeliveryModel');

// Get banner delivery
const getBannerDelivery = async (req, res) => {
    try {
        const banner = await BannerDelivery.getBanner();
        res.json(banner);
    } catch (error) {
        console.error('Lỗi khi lấy banner delivery:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

// Update banner delivery
const updateBannerDelivery = async (req, res) => {
    try {
        const { image_url } = req.body;
        if (!image_url) return res.status(400).json({ message: 'Thiếu image_url' });

        const data = { image_url };
        const result = await BannerDelivery.updateBanner(data);
        
        res.json({ message: 'Cập nhật thành công', result });
    } catch (error) {
        console.error('Lỗi khi cập nhật banner delivery:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getBannerDelivery,
    updateBannerDelivery
};
