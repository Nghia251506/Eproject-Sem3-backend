const ProductSizeImage = require("../models/productSizeImageModel");

// Lấy hình ảnh kích thước sản phẩm theo productSizeId
const getImages = async (req, res) => {
  const { productSizeId } = req.params;
  try {
    const images = await ProductSizeImage.getImagesByProductSizeId(productSizeId);
    res.json(images);
  } catch (error) {
    console.error("Lỗi khi lấy hình ảnh kích thước sản phẩm:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Thêm hình ảnh kích thước sản phẩm
const addImage = async (req, res) => {
  const { productSizeId, imageUrl } = req.body;
  if (!productSizeId || !imageUrl) {
    return res.status(400).json({ message: "Thiếu thông tin hình ảnh" });
  }
  try {
    const id = await ProductSizeImage.addImage(productSizeId, imageUrl);
    res.status(201).json({ message: "Thêm hình ảnh kích thước thành công", id });
  } catch (error) {
    console.error("Lỗi khi thêm hình ảnh kích thước sản phẩm:", error);
    res.status(500).json({ message: "Lỗi khi thêm hình ảnh", error: error.message });
  }
};

// Cập nhật hình ảnh kích thước sản phẩm
const updateImage = async (req, res) => {
  const { id } = req.params;
  const { imageUrl } = req.body;
  if (!imageUrl) {
    return res.status(400).json({ message: "Thiếu thông tin hình ảnh" });
  }
  try {
    const affected = await ProductSizeImage.updateImage(id, imageUrl);
    if (affected === 0) {
      return res.status(404).json({ message: "Không tìm thấy hình ảnh" });
    }
    res.json({ message: "Cập nhật hình ảnh thành công" });
  } catch (error) {
    console.error("Lỗi khi cập nhật hình ảnh:", error);
    res.status(500).json({ message: "Lỗi khi cập nhật hình ảnh", error: error.message });
  }
};

// Xóa hình ảnh kích thước sản phẩm
const deleteImage = async (req, res) => {
  const { id } = req.params;
  try {
    const affected = await ProductSizeImage.deleteImage(id);
    if (affected === 0) {
      return res.status(404).json({ message: "Không tìm thấy hình ảnh" });
    }
    res.json({ message: "Xóa hình ảnh thành công" });
  } catch (error) {
    console.error("Lỗi khi xóa hình ảnh:", error);
    res.status(500).json({ message: "Lỗi khi xóa hình ảnh", error: error.message });
  }
};

module.exports = { getImages, addImage, updateImage, deleteImage };
