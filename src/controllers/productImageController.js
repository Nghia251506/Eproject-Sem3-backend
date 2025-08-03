const ProductImage = require("../models/productImageModel");

const getImages = async (req, res) => {
  const product_id = req.params.product_id;
  try {
    const images = await ProductImage.getImagesByProductId(product_id);
    res.json(images);
  } catch (error) {
    console.error("Error fetching product images:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const addImage = async (req, res) => {
  const { product_id, image_url, position } = req.body;
  if (!product_id || !image_url) {
    return res.status(400).json({ message: "Thiếu thông tin hình ảnh" });
  }
  try {
    const id = await ProductImage.addImage(product_id, image_url, position);
    res.status(201).json({ message: "Thêm hình ảnh thành công", id });
  } catch (error) {
    console.error("Error adding image:", error);
    res.status(500).json({ message: "Lỗi khi thêm hình ảnh", error: error.message });
  }
};

const updateImage = async (req, res) => {
  const { id } = req.params;
  const { image_url, position } = req.body;
  if (!image_url || position === undefined) {
    return res.status(400).json({ message: "Thiếu thông tin cập nhật" });
  }
  try {
    const affected = await ProductImage.updateImage(id, image_url, position);
    if (affected === 0) {
      return res.status(404).json({ message: "Không tìm thấy hình ảnh" });
    }
    res.json({ message: "Cập nhật hình ảnh thành công" });
  } catch (error) {
    console.error("Error updating image:", error);
    res.status(500).json({ message: "Lỗi khi cập nhật hình ảnh", error: error.message });
  }
};

const deleteImage = async (req, res) => {
  const { id } = req.params;
  try {
    const affected = await ProductImage.deleteImage(id);
    if (affected === 0) {
      return res.status(404).json({ message: "Không tìm thấy hình ảnh" });
    }
    res.json({ message: "Xóa hình ảnh thành công" });
  } catch (error) {
    console.error("Error deleting image:", error);
    res.status(500).json({ message: "Lỗi khi xóa hình ảnh", error: error.message });
  }
};

module.exports = {
  getImages,
  addImage,
  updateImage,
  deleteImage,
};
