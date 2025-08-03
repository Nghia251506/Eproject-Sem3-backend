const Category = require('../models/categoryModel')

const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.getAllCategories();

        if (!categories || categories.length === 0) {
            return res.status(404).json({ message: "Không có danh mục nào" });
        }
        res.json(categories);
    } catch (err) {
        console.error("Lỗi khi lấy danh mục:", err);
        res.status(500).json({ message: "Lỗi server, vui lòng thử lại sau" });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.getCategoryById(req.params.id);
        if (!category) return res.status(404).json({ message: 'Không tìm thấy danh mục' });
        res.json(category);
    } catch (err) {
        console.error('Lỗi khi lấy danh mục:', err);
        res.status(500).json({ message: 'Lỗi server' });
    }
};

const addCategory = async (req,res) => {
    try{
        const {name, parent_id, img, number_viewers} = req.body
        const categoryId = await Category.addCategory(name, parent_id, img, number_viewers)
        res.status(201).json({message: 'Thêm danh mục thành công', categoryId})
    }catch(err){
        console.error('Lỗi khi thêm danh mục:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const updateCategory = async (req,res) => {
    try{
        const {name, parent_id, img, number_viewers} = req.body
        const affectedRows = await Category.updateCategory(req.params.id, name, parent_id, img, number_viewers)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy danh mục'})
        res.json({message: 'Cập nhật danh mục thành công'})
    }catch(err){
        console.error('Lỗi khi cập nhật danh mục:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const deleteCategory = async (req,res) => {
    try{
        const affectedRows = await Category.deleteCategory(req.params.id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy danh mục'})
        res.json({message: 'Xóa danh mục thành công'})
    }catch(err){
        console.error('Lỗi khi xóa danh mục:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

module.exports = { getAllCategories, addCategory, updateCategory, deleteCategory, getCategoryById }