const Size = require('../models/sizeModel')

const getAllSizes = async (req,res) => {
    try{
        const sizes = await Size.getAllSizes()
        res.json(sizes)
    }catch(err){
        console.error('Lỗi khi lấy kích thước:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const addSize = async (req,res) => {
    try{
        const {name, width, height, depth} = req.body
        const sizeId = await Size.addSize(name, width, height, depth)
        res.json({message: 'Thêm kích thước thành công', sizeId})
    }catch(err){
        console.error('Lỗi khi thêm kích thước:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const updateSize = async (req,res) => {
    try{
        const {name, width, height, depth} = req.body
        const affectedRows = await Size.updateSize(req.params.id, name, width, height, depth)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy kích thước'})
        res.json({message: 'Cập nhật kích thước thành công'})
    }catch(err){
        console.error('Lỗi khi cập nhật kích thước:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const deleteSize = async (req,res) => {
    try{
        const affectedRows = await Size.deleteSize(req.params.id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy kích thước'})
        res.json({message: 'Xóa kích thước thành công'})
    }catch(err){
        console.error('Lỗi khi xóa kích thước:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

module.exports = {getAllSizes, addSize, updateSize, deleteSize}