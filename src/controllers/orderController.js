const Order = require('../models/orderModel')
const db = require('../db')

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.getAllOrders();
        res.json(orders);
    } catch (error) {
        console.error("Lỗi khi lấy đơn hàng:", error);
        res.status(500).json({ message: "Lỗi server" });
    }
}

const getOrderById = async (req, res) => {
    try {
        const order = await Order.getOrderById(req.params.id);
        if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        res.json(order);
    } catch (error) {
        console.error("Lỗi khi lấy đơn hàng:", error);
        res.status(500).json({ message: "Lỗi server" });
    }
}

const getOrderItemByOrderId = async (req, res) => {
    try {
        const orderItems = await Order.getOrderItemByOrderId(req.params.orderId);
        if (!orderItems) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        res.json(orderItems);
    } catch (error) {
        console.error("Lỗi khi lấy đơn hàng:", error);
        res.status(500).json({ message: "Lỗi server" });
    }
}

const updateOrder = async (req, res) => {
    try {
        const { status } = req.body;
        const affectedRows = await Order.updateOrder(req.params.id, status);
        if (affectedRows === 0) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
        res.json({ message: "Cập nhật đơn hàng thành công" });
    } catch (error) {
        console.error("Lỗi khi cập nhật đơn hàng:", error);
        res.status(500).json({ message: "Lỗi server" });
    }
}

// Xử lý đặt đơn hàng (checkout)
const placeOrder = async (req, res) => {
  const { customer_name, customer_phone, shipping_address, items, note } = req.body;
  if (!customer_name || !customer_phone || !shipping_address || !items || !items.length) {
    return res.status(400).json({ message: "Thiếu thông tin đơn hàng" });
  }
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    let totalPrice = 0;
    for (const item of items) {
      if (!item.product_id || item.quantity === undefined) {
        throw new Error("Invalid order item");
      }
      // Fetch current price from stock table
      const priceSql = item.product_size_id
        ? "SELECT price FROM stock WHERE product_id = ? AND product_size_id = ? LIMIT 1"
        : "SELECT price FROM stock WHERE product_id = ? AND product_size_id IS NULL LIMIT 1";
      const priceParams = item.product_size_id
        ? [item.product_id, item.product_size_id]
        : [item.product_id];
      const [priceRows] = await connection.query(priceSql, priceParams);
      if (priceRows.length === 0) {
        throw new Error("Không tìm thấy giá cho sản phẩm");
      }
      const unitPrice = priceRows[0].price;
      item.unit_price = unitPrice;
      item.total_price = item.quantity * unitPrice;
      totalPrice += item.total_price;
    }
    const [orderResult] = await connection.query(
      `INSERT INTO orders (customer_name, customer_phone, shipping_address, status, total_price, note) VALUES (?, ?, ?, ?, ?, ?)`,
      [customer_name, customer_phone, shipping_address, 'Chờ xử lý', totalPrice, note]
    );
    const orderId = orderResult.insertId;
    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_size_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.product_id, item.product_size_id || null, item.quantity, item.unit_price, item.total_price]
      );
      const stockSql = item.product_size_id
        ? "UPDATE stock SET quantity = quantity - ? WHERE product_id = ? AND product_size_id = ?"
        : "UPDATE stock SET quantity = quantity - ? WHERE product_id = ? AND product_size_id IS NULL";
      const stockParams = item.product_size_id
        ? [item.quantity, item.product_id, item.product_size_id]
        : [item.quantity, item.product_id];
      const [stockRes] = await connection.query(stockSql, stockParams);
      if (stockRes.affectedRows === 0) {
        throw new Error("Không đủ stock cho sản phẩm");
      }
    }
    await connection.commit();
    res.status(201).json({ message: "Đặt hàng thành công", order_id: orderId });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Lỗi khi đặt hàng:", error);
    res.status(500).json({ message: "Lỗi khi đặt hàng", error: error.message });
  } finally {
    if (connection) connection.release();
  }
};

module.exports = {
  getAllOrders,
  updateOrder,
  getOrderById,
  getOrderItemByOrderId,
  placeOrder
};