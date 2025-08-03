const db = require('../db');

/**
 * Model for bannerDelivery table
 */
class BannerDelivery {
    /**
     * Get banner delivery data
     * @returns {Promise<Object|null>} Banner delivery data or null if not found
     */
    static async getBanner() {
        const [rows] = await db.query('SELECT * FROM bannerDelivery WHERE id = 1');
        return rows[0] || null;
    }

    /**
     * Update banner delivery data
     * @param {Object} data - Data to update
     * @returns {Promise<Object>} Database query result
     */
    static async updateBanner(data) {
        // Check if any record exists
        const [rows] = await db.query('SELECT id FROM bannerDelivery WHERE id = 1');
        
        if (rows.length === 0) {
            // If no record exists, perform insert
            const [result] = await db.query('INSERT INTO bannerDelivery SET id = 1, ?', data);
            return result;
        } else {
            // If record exists, perform update
            const [result] = await db.query('UPDATE bannerDelivery SET ? WHERE id = 1', [data]);
            return result;
        }
    }
}

module.exports = BannerDelivery;
