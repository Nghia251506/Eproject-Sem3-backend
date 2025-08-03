const BestSellerProducts = require("../models/bestSellerProductsModel");

const getAllBestSellerProducts = async (req, res) => {
  try {
    const products = await BestSellerProducts.getAllBestSellerProducts();
    res.json(products);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách Best Seller:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const addBestSellerProduct = async (req, res) => {
  try {
    const { product_id } = req.body;
    if (!product_id) {
      return res.status(400).json({ message: "Thiếu product_id" });
    }
    await BestSellerProducts.addBestSellerProduct(product_id);
    res.status(201).json({ message: "Thêm Best Seller thành công" });
  } catch (error) {
    console.error("Lỗi khi thêm Best Seller:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const deleteBestSellerProduct = async (req, res) => {
  try {
    const { product_id } = req.params;
    await BestSellerProducts.deleteBestSellerProduct(product_id);
    res.json({ message: "Xóa Best Seller thành công" });
  } catch (error) {
    console.error("Lỗi khi xóa Best Seller:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const updateDisplayOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Dữ liệu không hợp lệ" });
    }

    const updatePromises = items.map((item) => {
      return BestSellerProducts.updateDisplayOrder(
        item.product_id,
        item.display_order
      );
    });

    await Promise.all(updatePromises);

    res.json({ message: "Cập nhật thứ tự hiển thị thành công" });
  } catch (error) {
    console.error("Lỗi khi cập nhật vị trí hiển thị:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  getAllBestSellerProducts,
  addBestSellerProduct,
  deleteBestSellerProduct,
  updateDisplayOrder,
};
