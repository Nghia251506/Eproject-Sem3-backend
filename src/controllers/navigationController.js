const Navigation = require('../models/navigationModel');

const getNavigation = async (req, res) => {
    try {
        const navigation = await Navigation.getNavigation();
        res.json(navigation);
    } catch (error) {
        console.error('Lỗi khi lấy thông tin navigation:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

const updateNavigation = async (req, res) => {
    try {
        const { link_facebook, link_youtube, link_shoppe, link_zalo, link_tiktok } = req.body;
        if (!link_facebook || !link_youtube || !link_shoppe || !link_zalo || !link_tiktok) {
            return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
        }

        const result = await Navigation.updateNavigation({
            link_facebook,
            link_youtube,
            link_shoppe,
            link_zalo,
            link_tiktok
        });

        res.json({ message: 'Cập nhật thành công' });
    } catch (error) {
        console.error('Lỗi khi cập nhật navigation:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getNavigation,
    updateNavigation
};
