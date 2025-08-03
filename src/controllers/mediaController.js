const Media = require('../models/mediaModel')

const getMediaById = async(req,res) => {
    try{
        const media = await Media.getMedia(req.params.id)
        if(!media){
            return res.status(404).json({message: 'Không tìm thấy media'})
        }
        res.json(media)
    }catch(err){
        console.error('L��i khi lấy media:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const addMedia = async(req,res) => {
    try{
        const {url, type, product_id, user_id, post_id} = req.body
        const mediaId = await Media.addMedia(url, type, product_id, user_id, post_id)
        res.status(201).json({message: 'Thêm media thành công', mediaId})
    }catch(err){
        console.error('L��i khi thêm media:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const updateMedia = async(req,res) => {
    try{
        const {url, type, product_id, user_id, post_id} = req.body
        const affectedRows = await Media.updateMedia(req.params.id, url, type, product_id, user_id, post_id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy media'})
        res.json({message: 'Cập nhật media thành công'})
    }catch(err){
        console.error('L��i khi cập nhật media:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const deleteMedia = async(req,res) => {
    try{
        const affectedRows = await Media.deleteMedia(req.params.id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy media'})
        res.json({message: 'Xóa media thành công'})
    }catch(err){
        console.error('L��i khi xóa media:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

module.exports = {getMediaById, addMedia, updateMedia, deleteMedia}