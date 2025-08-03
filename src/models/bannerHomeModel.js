const db = require('../db');

const BannerHome = {
  // Get all banner homes
  getAllBannerHomes: async () => {
    const [rows] = await db.query('SELECT * FROM bannerHome');
    return rows;
  },

  // Get a banner home by id
  getBannerHomeById: async (id) => {
    const [rows] = await db.query('SELECT * FROM bannerHome WHERE id = ?', [id]);
    return rows[0];
  },

  // Create a new banner home
  createBannerHome: async (image_url, link) => {
    const [result] = await db.query(
      'INSERT INTO bannerHome (image_url, link) VALUES (?, ?)',
      [image_url, link]
    );
    return result.insertId;
  },

  // Update a banner home
  updateBannerHome: async (id, image_url, link) => {
    const [result] = await db.query(
      'UPDATE bannerHome SET image_url = ?, link = ? WHERE id = ?',
      [image_url, link, id]
    );
    return result.affectedRows;
  },

  // Delete a banner home
  deleteBannerHome: async (id) => {
    const [result] = await db.query('DELETE FROM bannerHome WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = BannerHome;
