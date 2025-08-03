const db = require("../db");

const Order = {
  getAllOrders: async () => {
    const [rows] = await db.query("SELECT * FROM orders ORDER BY id DESC");
    return rows.map(row => ({
      id: row.id,
      customer_name: row.customer_name,
      customer_phone: row.customer_phone,
      customer_email: row.customer_email,
      shipping_address: row.shipping_address,
      status: row.status,
      total_price: parseFloat(row.total_price),
      note: row.note,
      created_at: row.created_at
    }));
  },
  getOrderById: async (id) => {
    // Lấy thông tin đơn hàng
    const [orders] = await db.query("SELECT * FROM orders WHERE id = ?", [id]);
    if (orders.length === 0) return null;

    const order = orders[0];

    // Lấy danh sách sản phẩm trong đơn hàng
    const [items] = await db.query(
      `
          SELECT 
            oi.*,
            p.name AS product_name,
            ps.size AS product_size
          FROM order_items oi
          LEFT JOIN products p ON oi.product_id = p.id
          LEFT JOIN product_sizes ps ON oi.product_size_id = ps.id
          WHERE oi.order_id = ?
        `,
      [id]
    );

    // Gắn danh sách order items vào đơn hàng
    order.orderItems = items;

    return order;
  },

  getOrderItemByOrderId: async (orderId) => {
    const [rows] = await db.query(
      `
      SELECT 
        oi.id AS order_item_id,
        oi.order_id,
        oi.quantity,
        oi.unit_price,
        oi.total_price,
        p.id AS product_id,
        p.name AS product_name,
        p.code AS product_code,
        p.color AS product_color,
        p.icon AS product_icon,
        p.has_size,
        ps.id AS size_id,
        ps.size,
        COALESCE(psi.image_url, pi.image_url) AS image_url
      FROM order_items oi
      LEFT JOIN products p ON oi.product_id = p.id
      LEFT JOIN product_sizes ps ON oi.product_size_id = ps.id
      LEFT JOIN product_size_images psi ON ps.id = psi.product_size_id
      LEFT JOIN (
        SELECT product_id, image_url
        FROM product_images
        WHERE position = 1
      ) pi ON p.id = pi.product_id
      WHERE oi.order_id = ?;
      `,
      [orderId]
    );
    return rows;
  },

  updateOrder: async (id, status) => {
    const [rows] = await db.query("UPDATE orders SET status=? WHERE id=?", [
      status,
      id,
    ]);
    return rows.affectedRows;
  },
};

module.exports = Order;
