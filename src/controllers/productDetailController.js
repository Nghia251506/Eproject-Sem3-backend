const ProductDetail = require("../models/productDetailModel");

// Lấy chi tiết sản phẩm
const getProductDetail = async (req, res) => {
  const { product_id } = req.params;
  try {
    const productDetail = await ProductDetail.getProductDetail(product_id);
    res.status(200).json(productDetail);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy chi tiết sản phẩm", error });
  }
};

// Thêm mới chi tiết sản phẩm
const createProductDetail = async (req, res) => {
  const { product_id, content } = req.body;
  try {
    const newId = await ProductDetail.createProductDetail(product_id, content);
    res.status(201).json({ id: newId });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi thêm chi tiết sản phẩm", error });
  }
};

// Cập nhật chi tiết sản phẩm
const updateProductDetail = async (req, res) => {
  const { product_id } = req.params;
  const { content } = req.body;
  try {
    const updated = await ProductDetail.updateProductDetail(
      product_id,
      content
    );
    if (updated) {
      res.status(200).json({ message: "Cập nhật thành công" });
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Lỗi khi cập nhật chi tiết sản phẩm", error });
  }
};

// Xóa chi tiết sản phẩm
const deleteProductDetail = async (req, res) => {
  const { product_id } = req.params;
  try {
    const deleted = await ProductDetail.deleteProductDetail(product_id);
    if (deleted) {
      res.status(200).json({ message: "Xóa thành công" });
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi xóa chi tiết sản phẩm", error });
  }
};

module.exports = {
  getProductDetail,
  createProductDetail,
  updateProductDetail,
  deleteProductDetail,
};
