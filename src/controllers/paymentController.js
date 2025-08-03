const Payment = require('../models/paymentModel')


const getAllPayments = async(req,res) => {
    try{
        const payments = await Payment.getAllPayments()
        res.json(payments)
    }catch(err){
        console.error('L��i khi lấy thanh toán:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const addPayment = async(req,res) => {
    try{
        const {order_id, payment_method, status} = req.body
        const paymentId = await Payment.addPayment(order_id, payment_method, status)
        res.status(201).json({message: 'Thêm thanh toán thành công', paymentId})
    }catch(err){
        console.error('L��i khi thêm thanh toán:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

const updatePayment = async(req,res) => {
    try{
        const {order_id, payment_method, status} = req.body
        const affectedRows = await Payment.updatePayment(req.params.id, order_id, payment_method, status)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy thanh toán'})
        res.json({message: 'Cập nhật thanh toán thành công'})
    }catch(err){
        console.error('L��i khi cập nhật thanh toán:',err)
        res.status(500).json({message: 'L��i server'})
    }
}

module.exports = {getAllPayments, addPayment, updatePayment}