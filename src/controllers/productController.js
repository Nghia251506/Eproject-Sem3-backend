const Product = require("../models/productModel");
const ProductSale = require("../models/productSaleModel");

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    const sale = await ProductSale.getProductSale();
    const productWithSale = products.map(product => {
      const salePrice = product.price * (1 + sale?.sale / 100);
      return {
        ...product,
        price_sales: parseFloat(salePrice.toFixed(0))
      };
    });
    res.json(productWithSale);
  } catch (error) {
    console.error("Lỗi khi lấy sản phẩm:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const getAllProductsActive = async (req, res) => {
  try {
    const products = await Product.getAllProductsActive();
    res.json(products);
  } catch (error) {
    console.error("Lỗi khi lấy sản phẩm:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.getProductById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(product);
  } catch (error) {
    console.error("Lỗi khi lấy sản phẩm:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const addProduct = async (req, res) => {
  try {
    const {
      code,
      name,
      description,
      category_id,
      status,
      color,
      icon,
      title,
      has_size,
    } = req.body;

    if (
      !code ||
      !name ||
      !description ||
      !category_id ||
      !color ||
      !icon ||
      !title ||
      has_size === undefined || has_size === null
    ) {
      return res.status(400).json({ error: "Thiếu thông tin sản phẩm" });
    }

    //Gọi model để thêm sản phẩm vào database
    const productId = await Product.addProduct(
      code,
      name,
      description,
      category_id,
      status,
      color,
      icon,
      title,
      has_size
    );

    res.json({ message: "Thêm sản phẩm thành công", product_id: productId });
  } catch (error) {
    console.error("Lỗi khi thêm sản phẩm:", error);
    res.status(500).json({ error: "Lỗi khi thêm sản phẩm" });
  }
};

const addListProducts = async (req, res) => {
  try {
    const data = req.body;
    const isArray = Array.isArray(data);

    const products = isArray ? data : [data]; // Convert về array

    const insertedIds = [];

    for (const product of products) {
      const { code, name, description, category_id, status, color, icon, title, has_size } = product;

      if (!code || !name || !description || !category_id || !color || !icon || !title || has_size === undefined) {
        return res.status(400).json({ error: "Thiếu thông tin sản phẩm" });
      }

      const productId = await Product.addProduct(
        code, name, description, category_id, status, color, icon, title, has_size
      );
      insertedIds.push(productId);
    }

    res.json({ 
      message: isArray ? "Thêm nhiều sản phẩm thành công" : "Thêm sản phẩm thành công", 
      product_ids: insertedIds 
    });
  } catch (error) {
    console.error("Lỗi khi thêm sản phẩm:", error);
    res.status(500).json({ error: "Lỗi khi thêm sản phẩm" });
  }
};


const updateProduct = async (req, res) => {
  try {
    const {
      code,
      name,
      description,
      category_id,
      status,
      color,
      icon,
      title,
      has_size,
    } = req.body;
    const affectedRows = await Product.updateProduct(
      req.params.id,
      code,
      name,
      description,
      category_id,
      status,
      color,
      icon,
      title,
      has_size
    );
    if (affectedRows === 0)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json({ message: "Cập nhật sản phẩm thành công" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const affectedRows = await Product.deleteProduct(req.params.id);
    if (affectedRows === 0)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json({ message: "Xóa sản phẩm thành công" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Tìm kiếm sản phẩm theo tên
const searchProducts = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: "Thiếu tham số name" });
    const products = await Product.searchProducts(name);
    res.json(products);
  } catch (error) {
    console.error("Lỗi khi tìm kiếm sản phẩm:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  getAllProducts,
  getAllProductsActive,
  getProductById,
  addProduct,
  addListProducts,
  updateProduct,
  deleteProduct,
  searchProducts
};
