const db = require("../db");

const Stock = {
  getStockByProductId: async (product_id) => {
    const sql = "SELECT * FROM stock WHERE product_id = ?";
    const result = await db.query(sql, [product_id]);
    return result[0];
  },

  addStock: async (product_id, product_size_id, quantity, price) => {
    const sql = "INSERT INTO stock (product_id, product_size_id, quantity, price) VALUES (?, ?, ?, ?)";
    const [result] = await db.query(sql, [product_id, product_size_id, quantity, price]);
    return result.insertId;
  },

  updateStockByProductId: async (product_id, quantity, price) => {
    const [rows] = await db.query("SELECT * FROM stock WHERE product_id = ? AND product_size_id IS NULL", [product_id]);
    if (rows.length === 0) {
      await db.query("INSERT INTO stock (product_id, quantity, price) VALUES (?, ?, ?)", [product_id, quantity, price]);
      return { inserted: true };
    }
    const sql = "UPDATE stock SET quantity = ?, price = ? WHERE product_id = ?";
    await db.query(sql, [quantity, price, product_id]);
    return { updated: true };
  },

  updateStockByProductIdAndSizeId: async (product_id, product_size_id, quantity, price) => {
    const [rows] = await db.query("SELECT * FROM stock WHERE product_id = ? AND product_size_id = ?", [product_id, product_size_id]);
    if (rows.length === 0) {
      await db.query("INSERT INTO stock (product_id, product_size_id, quantity, price) VALUES (?, ?, ?, ?)", [product_id, product_size_id, quantity, price]);
      return { inserted: true };
    }
    const sql = "UPDATE stock SET quantity = ?, price = ? WHERE product_id = ? AND product_size_id = ?";
    await db.query(sql, [quantity, price, product_id, product_size_id]);
    return { updated: true };
  },

  deleteStock: async (id) => {
    const sql = "DELETE FROM stock WHERE id = ?";
    const [result] = await db.query(sql, [id]);
    return result.affectedRows;
  },
};

module.exports = Stock;
