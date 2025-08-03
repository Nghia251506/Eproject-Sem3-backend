const BannerProduct = require('../models/bannerProductModel');

const getBanner = async (req, res) => {
    try {
        const banner = await BannerProduct.getBanner();
        res.json(banner);
    } catch (error) {
        console.error('Lỗi khi lấy banner:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

const updateBanner = async (req, res) => {
    try {
        const { image_url, link_youtube } = req.body;
        
        if (!image_url) {
            return res.status(400).json({ message: 'Thiếu URL hình ảnh' });
        }

        const result = await BannerProduct.updateBanner({
            image_url,
            link_youtube
        });

        res.json({ message: 'Cập nhật banner thành công' });
    } catch (error) {
        console.error('Lỗi khi cập nhật banner:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getBanner,
    updateBanner
};
