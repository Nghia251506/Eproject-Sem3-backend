const Tag = require('../models/tagModel')

const getAllTags = async(req,res) => {
    try{
        const tags = await Tag.getAllTags()
        res.json(tags)
    }catch(err){
        console.error('Lỗi khi lấy tất cả tags:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const addTag = async(req,res) => {
    try{
        const {title} = req.body
        const tagId = await Tag.addTag(title)
        res.status(201).json({message: 'Thêm tag thành công', tagId})
    }catch(err){
        console.error('Lỗi khi thêm tag:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const updateTag = async(req,res) => {
    try{
        const {title} = req.body
        const affectedRows = await Tag.updateTag(req.params.id, title)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy tag'})
        res.json({message: 'Cập nhật tag thành công'})
    }catch(err){
        console.error('Lỗi khi cập nhật tag:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const deleteTag = async(req,res) => {
    try{
        const affectedRows = await Tag.deleteTag(req.params.id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy tag'})
        res.json({message: 'Xóa tag thành công'})
    }catch(err){
        console.error('Lỗi khi xóa tag:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

module.exports = {getAllTags, addTag, updateTag, deleteTag}