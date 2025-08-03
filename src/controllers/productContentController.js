const ProductContent = require('../models/productContentModel');

// Lấy product content theo productId
const getProductContent = async (req, res) => {
  try {
    const content = await ProductContent.getAllProductContent();
    if (!content || content.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy nội dung sản phẩm' });
    }

    // Bóc tách dữ liệu
    const title = content.find(item => item.id === 1)?.content || '';
    const features = content
      .filter(item => item.id > 1)
      .map(item => item.content);

    res.json({ title, features });
  } catch (error) {
    console.error('Lỗi khi lấy nội dung sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};


// Cập nhật hoặc thêm mới product content
const updateProductContent = async (req, res) => {
  try {
    const { title, features } = req.body;

    if (!title || !Array.isArray(features)) {
      return res.status(400).json({ message: 'Thiếu title hoặc features không hợp lệ' });
    }

    await ProductContent.saveStructuredContent(title, features);
    res.json({ message: 'Cập nhật nội dung sản phẩm thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật nội dung sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};


// Xóa product content
const deleteProductContent = async (req, res) => {
  try {
    const { id } = req.params;
    await ProductContent.deleteProductContent(id);
    res.json({ message: 'Xóa nội dung sản phẩm thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa nội dung sản phẩm:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getProductContent,
  updateProductContent,
  deleteProductContent
};
