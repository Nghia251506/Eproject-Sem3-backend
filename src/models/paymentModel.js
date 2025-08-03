const db = require('../db')

const Payment = {
    getAllPayments: async () => {
        const [rows] = await db.query('SELECT * FROM payments')
        return rows
    },
    addPayment: async (order_id, payment_method, status) => {
        const [rows] = await db.query('INSERT INTO payments (order_id, payment_method, status) VALUES (?,?,?)',[order_id, payment_method, status])
        return rows.insertId;
    },
    updatePayment: async (id, order_id, payment_method, status) => {
        const [rows] = await db.query('UPDATE payments SET order_id=?, payment_method=?, status=? WHERE id=?', [order_id, payment_method, status, id])
        return rows.affectedRows;
    }
}

module.exports = Payment;