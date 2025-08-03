const db = require("../db");

const Product = {
  getAllProducts: async () => {
    const sql = `
      SELECT 
        p.id AS product_id,
        p.code AS product_code,
        p.name AS product_name,
        p.description AS product_description,
        p.category_id AS product_category_id,
        p.status AS product_status,
        p.created_at AS product_created_at,
        p.updated_at AS product_updated_at,
        p.color AS product_color,
        p.icon AS product_icon,
        p.title AS product_title,
        p.has_size AS product_has_size,
        (
          CASE
            WHEN p.has_size = 1 THEN (
              SELECT MIN(s.price) 
              FROM stock s 
              WHERE s.product_id = p.id
            )
            ELSE (
              SELECT s.price 
              FROM stock s 
              WHERE s.product_id = p.id AND s.product_size_id IS NULL
              LIMIT 1
            )
          END
        ) AS product_price,
        (
          CASE
            WHEN p.has_size = 1 THEN (
              SELECT SUM(s.quantity) 
              FROM stock s 
              WHERE s.product_id = p.id
            )
            ELSE (
              SELECT s.quantity 
              FROM stock s 
              WHERE s.product_id = p.id AND s.product_size_id IS NULL
              LIMIT 1
            )
          END
        ) AS product_stock,
        (
          SELECT COUNT(*) 
          FROM favorites f 
          WHERE f.product_id = p.id
        ) AS favorite_count,
        pi.image_url AS image_url,
        pi.position AS image_position
      FROM 
        products p
      LEFT JOIN 
        product_images pi ON p.id = pi.product_id
      ORDER BY 
        p.id DESC, pi.position;
    `;

    const [rows] = await db.query(sql);

    const productsMap = new Map();

    for (const row of rows) {
      const {
        product_id,
        product_code,
        product_name,
        product_description,
        product_category_id,
        product_status,
        product_created_at,
        product_updated_at,
        product_color,
        product_icon,
        product_title,
        product_has_size,
        product_price,
        product_stock,
        image_url,
        favorite_count
      } = row;

      if (!productsMap.has(product_id)) {
        productsMap.set(product_id, {
          id: product_id,
          code: product_code,
          name: product_name,
          description: product_description,
          category_id: product_category_id,
          status: product_status,
          created_at: product_created_at,
          updated_at: product_updated_at,
          color: product_color,
          icon: product_icon,
          title: product_title,
          has_size: product_has_size,
          price: parseFloat(product_price),
          
          stock: product_stock,
          images: [],
          favorite_count: favorite_count
        });
      }

      if (image_url) {
        productsMap.get(product_id).images.push(image_url);
      }
    }

    return Array.from(productsMap.values());
  },

  // 📌 Tìm kiếm sản phẩm theo tên
  searchProducts: async function(name) {
    // Lấy tất cả sản phẩm rồi lọc theo tên
    const products = await this.getAllProducts();
    const removeAccents = (str) =>
      str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase();
    const keyword = removeAccents(name);
    return products.filter(p => removeAccents(p.name).includes(keyword));
  },

  // 📌 Lấy sản phẩm theo ID
  getProductById: async (id) => {
    const sql = `
      SELECT 
        p.id,
        p.code,
        p.name,
        p.description,
        p.status,
        p.created_at,
        p.updated_at,
        p.color,
        p.icon,
        p.title,
        p.has_size,
        p.category_id,
        c.name
      FROM 
        products p
      LEFT JOIN 
        categories c ON p.category_id = c.id
      WHERE 
        p.id = ?;
    `;
    const [rows] = await db.query(sql, [id]);
    return rows[0];
  },

  // 📌 Thêm sản phẩm mới
  addProduct: async (code, name, description, category_id, status = 'active', color, icon, title, has_size = 0) => {
    const connection = await db.getConnection();
    try {
      const [result] = await connection.execute(
        `INSERT INTO products (code, name, description, category_id, status, color, icon, title, has_size)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [code, name, description, category_id, status, color, icon, title, has_size]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    } finally {
      connection.release();
    }
  },
  

  // 📌 Cập nhật sản phẩm
  updateProduct: async (id, code, name, description, category_id, status, color, icon, title, has_size) => {
    const sql = `
      UPDATE products 
      SET code = ?, name = ?, description = ?, category_id = ?, status = ?, color = ?, icon = ?, title = ?, has_size = ?
      WHERE id = ?
    `;
    const [result] = await db.query(sql, [
      code,
      name,
      description,
      category_id,
      status,
      color,
      icon,
      title,
      has_size,
      id,
    ]);
    return result.affectedRows;
  },

  // 📌 Xóa sản phẩm
  deleteProduct: async (id) => {
    const sql = "DELETE FROM products WHERE id = ?";
    const [result] = await db.query(sql, [id]);
    return result.affectedRows;
  },
};

module.exports = Product;
