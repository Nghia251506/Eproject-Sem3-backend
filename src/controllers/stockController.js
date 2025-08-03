const Stock = require('../models/stockModel');
const ProductSale = require('../models/productSaleModel');

// Lấy stock theo product_id
const getStockByProductId = async (req, res) => {
  const { product_id } = req.params;
  try {
    const stocks = await Stock.getStockByProductId(product_id);
    const sale = await ProductSale.getProductSale();
    const priceSales = stocks.map(stock => {
      const salePrice = stock.price * (1 + sale?.sale / 100);
      return {
        ...stock,
        price_sales: parseFloat(salePrice.toFixed(0))
      }
    })
    res.json(priceSales);
  } catch (error) {
    console.error('Lỗi khi lấy stock:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Thêm stock
const addStock = async (req, res) => {
  const { product_id, product_size_id, quantity, price } = req.body;
  if (!product_id || quantity === undefined) {
    return res.status(400).json({ message: 'Thiếu thông tin stock' });
  }
  try {
    const id = await Stock.addStock(product_id, product_size_id, quantity, price);
    res.status(201).json({ message: 'Thêm stock thành công', id });
  } catch (error) {
    console.error('Lỗi khi thêm stock:', error);
    res.status(500).json({ message: 'Lỗi khi thêm stock', error: error.message });
  }
};

// Cập nhật stock
const updateStockByProductId = async (req, res) => {
  const { product_id } = req.params;
  const { quantity, price } = req.body;
  if (quantity === undefined || price === undefined) {
    return res.status(400).json({ message: 'Thiếu thông tin cập nhật' });
  }
  try {
    const affected = await Stock.updateStockByProductId(product_id, quantity, price);
    if (affected === 0) {
      return res.status(404).json({ message: 'Không tìm thấy stock' });
    }
    res.json({ message: 'Cập nhật stock thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật stock:', error);
    res.status(500).json({ message: 'Lỗi khi cập nhật stock', error: error.message });
  }
};

const updateStockByProductIdAndSizeId = async (req, res) => {
  const { product_id, product_size_id } = req.params;
  const { quantity, price } = req.body;
  if (quantity === undefined || price === undefined) {
    return res.status(400).json({ message: 'Thiếu thông tin cập nhật' });
  }
  try {
    const affected = await Stock.updateStockByProductIdAndSizeId(product_id, product_size_id, quantity, price);
    if (affected === 0) {
      return res.status(404).json({ message: 'Không tìm thấy stock' });
    }
    res.json({ message: 'Cập nhật stock thành công' });
  } catch (error) {
    console.error('Lỗi khi cập nhật stock:', error);
    res.status(500).json({ message: 'Lỗi khi cập nhật stock', error: error.message });
  }
};

// Xóa stock
const deleteStock = async (req, res) => {
  const { id } = req.params;
  try {
    const affected = await Stock.deleteStock(id);
    if (affected === 0) {
      return res.status(404).json({ message: 'Không tìm thấy stock' });
    }
    res.json({ message: 'Xóa stock thành công' });
  } catch (error) {
    console.error('Lỗi khi xóa stock:', error);
    res.status(500).json({ message: 'Lỗi khi xóa stock', error: error.message });
  }
};

module.exports = { getStockByProductId, addStock, updateStockByProductId, updateStockByProductIdAndSizeId, deleteStock };
