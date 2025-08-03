const db = require('../db');

const Category = {
    getAllCategories: async () => {
        const [rows] = await db.query('SELECT * FROM categories');
        return rows;
    },

    buildCategoryTree: (categories) => {
        const categoryMap = new Map();

        //Tạo bản đồ danh mục (Map) theo id
        categories.forEach(category => {
            category.children = [];
            categoryMap.set(category.id, category);
        });

        let rootCategory = null;

        //Xây dựng cây danh mục
        categories.forEach(category => {
            if (category.parent_id === null) {
                rootCategory = category; // Chỉ có một danh mục gốc
            } else {
                const parent = categoryMap.get(category.parent_id);
                if (parent) {
                    parent.children.push(category);
                }
            }
        });

        return rootCategory ? [rootCategory] : [];
    },

    getCategoryById: async (id) => {
        const [rows] = await db.query('SELECT * FROM categories WHERE id=?', [id]);
        return rows[0];
    },

    addCategory: async (name, parent_id, img, number_viewers) => {
        const [rows] = await db.query('INSERT INTO categories (name, parent_id, img, number_viewers) VALUES (?, ?, ?, ?)', [name, parent_id, img, number_viewers]);
        return rows.insertId;
    },

    updateCategory: async (id, name, parent_id, img, number_viewers) => {
        const [rows] = await db.query('UPDATE categories SET name=?, parent_id=?, img=?, number_viewers=? WHERE id=?', [name, parent_id, img, number_viewers, id]);
        return rows.affectedRows;
    },

    deleteCategory: async (id) => {
        const [rows] = await db.query('DELETE FROM categories WHERE id=?', [id]);
        return rows.affectedRows;
    }
};

module.exports = Category;
