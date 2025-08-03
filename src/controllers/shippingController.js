const Shipping = require('../models/shippingModel')

const getAllShipments = async(req,res) => {
    try{
        const shipments = await Shipping.getAllShipments()
        res.json(shipments)
    }catch(err){
        console.error('L��i khi lấy đơn hàng:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const addShipment = async(req,res) => {
    try{
        const {order_id, address, city, postal_code, tracking_number} = req.body
        const shippingId = await Shipping.addShipment(order_id, address, city, postal_code, tracking_number)
        res.status(201).json({message: 'Thêm đơn hàng giao hàng thành công', shippingId})
    }catch(err){
        console.error('L��i khi thêm đơn hàng:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const updateShipment = async(req,res) => {
    try{
        const {order_id, address, city, postal_code, tracking_number} = req.body
        const affectedRows = await Shipping.updateShipment(req.params.id, order_id, address, city, postal_code, tracking_number)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy đơn hàng'})
        res.json({message: 'Cập nhật đơn hàng giao hàng thành công'})
    }catch(err){
        console.error('L��i khi cập nhật đơn hàng:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

module.exports = {getAllShipments, addShipment, updateShipment}