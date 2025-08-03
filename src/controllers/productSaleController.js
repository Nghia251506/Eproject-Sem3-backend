const ProductSale = require('../models/productSaleModel');

const getProductSale = async (req, res) => {
    try {
        const productSale = await ProductSale.getProductSale();
        if (!productSale) return res.status(404).json({ message: 'Không tìm thấy thông tin giảm giá' });
        res.json(productSale);
    } catch (error) {
        console.error('Lỗi khi lấy thông tin giảm giá:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

const updateProductSale = async (req, res) => {
    try {
        const { sale } = req.body;
        
        if (!sale) {
            return res.status(400).json({ message: 'Thiếu thông tin bắt buộc' });
        }

        const result = await ProductSale.updateProductSale(sale);
        res.json({ message: 'Cập nhật thông tin giảm giá thành công', result });
    } catch (error) {
        console.error('Lỗi khi cập nhật thông tin giảm giá:', error);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

module.exports = {
    getProductSale,
    updateProductSale
};