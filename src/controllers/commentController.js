const Comment = require('../models/commentModel')

const getAllComments = async(eq, res) => {
    try{
        const comments = await Comment.getAllComments()
        res.json(comments)
    }catch(err){
        console.error('L��i khi lấy bình luận:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const addComment = async(req, res) => {
    try{
        const {post_id, user_id, content} = req.body
        const commentId = await Comment.addComment(post_id, user_id, content)
        res.status(201).json({message: 'Thêm bình luận thành công', commentId})
    }catch(err){
        console.error('L��i khi thêm bình luận:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const updateComment = async(req, res) => {
    try{
        const {post_id, user_id, content} = req.body
        const affectedRows = await Comment.updateComment(req.params.id, post_id, user_id, content)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy bình luận'})
        res.json({message: 'Cập nhật bình luận thành công'})
    }catch(err){
        console.error('L��i khi cập nhật bình luận:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

module.exports = {getAllComments, addComment, updateComment}