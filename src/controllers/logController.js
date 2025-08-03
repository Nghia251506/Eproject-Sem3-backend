const Log = require('../models/logModel')

const getAllLogs = async(req,res) => {
    try{
        const logs = await Log.getAllLogs()
        res.json(logs)
    }catch(err){
        console.error('L��i khi lấy log:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const addLog = async(req, res) => {
    try{
        const {user_id, action, ip_address} = req.body
        await Log.addLog(user_id, action, ip_address)
        res.json({message: 'Thêm log thành công'})
    }catch(err){
        console.error('L��i khi thêm log:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const updateLog = async(req,res) => {
    try{
        const {user_id, action, ip_address} = req.body
        await Log.updateLog(req.params.id, user_id, action, ip_address)
        res.json({message: 'Cập nhật log thành công'})
    }catch(err){
        console.error('L��i khi cập nhật log:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const deleteLog = async(req,res) => {
    try{
        await Log.deleteLog(req.params.id)
        res.json({message: 'Xóa log thành công'})
    }catch(err){
        console.error('L��i khi xóa log:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

module.exports = {getAllLogs, addLog, updateLog, deleteLog}