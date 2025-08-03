const db = require("../db");

const Rating = {
    // Thêm đánh giá mới
    createRating: async (product_id, rating, comment, title) => {
        const sql = "INSERT INTO ratings (product_id, rating, comment, title) VALUES (?, ?, ?, ?)";
        const [result] = await db.query(sql, [product_id, rating, comment, title]);
        return result.insertId;
    },

    getProductRatings: async (product_id) => {
        const sql = `
            SELECT 
                r.id,
                r.product_id,
                r.rating,
                r.comment,
                r.created_at,
                r.title,
                GROUP_CONCAT(ri.image_url) AS image_url
            FROM ratings r
            LEFT JOIN ratings_images ri ON r.id = ri.ratings_id
            WHERE r.product_id = ?
            GROUP BY r.id, r.product_id, r.rating, r.comment, r.created_at, r.title
        `;
        const [rows] = await db.query(sql, [product_id]);
        return rows;
    },

    // Xây dựng cây đánh giá
    buildRatingTree: (ratings) => {
        const ratingMap = new Map();

        // Tạo Map chứa tất cả đánh giá
        ratings.forEach(rating => {
            rating.replies = []; // Thêm mảng chứa phản hồi
            ratingMap.set(rating.id, rating);
        });

        let rootRatings = [];

        // Xây dựng cây đánh giá
        ratings.forEach(rating => {
            if (rating.parent_id === null) {
                rootRatings.push(rating); // Đánh giá gốc
            } else {
                const parent = ratingMap.get(rating.parent_id);
                if (parent) {
                    parent.replies.push(rating); // Thêm vào danh sách phản hồi của cha
                }
            }
        });

        return rootRatings;
    },



    // Cập nhật đánh giá
    updateRating: async (id, rating, comment) => {
        const sql = "UPDATE ratings SET rating = ?, comment = ? WHERE id = ?";
        const [result] = await db.query(sql, [rating, comment, id]);
        return result.affectedRows > 0;
    },

    // Xóa đánh giá
    deleteRating: async (id) => {
        const sql = "DELETE FROM ratings WHERE id = ?";
        const [result] = await db.query(sql, [id]);
        return result.affectedRows > 0;
    },

    // Lấy điểm đánh giá trung bình của sản phẩm
    getAverageRating: async (product_id) => {
        const sql = `
            SELECT AVG(rating) as average_rating, COUNT(*) as total_ratings 
            FROM ratings 
            WHERE product_id = ?
        `;
        const [rows] = await db.query(sql, [product_id]);
        return {
            averageRating: rows[0].average_rating || 0,
            totalRatings: rows[0].total_ratings || 0
        };
    }
};

module.exports = Rating;
