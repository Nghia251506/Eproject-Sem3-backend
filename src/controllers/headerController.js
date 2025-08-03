const Header = require('../models/headerModel');

const getHeader = async (req, res) => {
    try {
        const header = await Header.getHeader();
        if (!header) {
            return res.status(404).json({ message: 'Không tìm thấy header' });
        }
        res.json(header);
    } catch (err) {
        console.error('Lỗi khi lấy header:', err);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

const updateHeader = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ message: 'Body is required' });
        }
        const result = await Header.updateHeader(req.body);
        res.json({ message: 'Cập nhật header thành công', result });
    } catch (err) {
        console.error('Lỗi khi cập nhật header:', err);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getHeader,
    updateHeader
};
