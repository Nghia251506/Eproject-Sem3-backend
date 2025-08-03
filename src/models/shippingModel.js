const db = require('../db')

const Shipping = {
    getAllShipments: async () => {
        const [rows] = await db.query('SELECT * FROM shipping')
        return rows
    },
    addShipment: async (order_id, address, city, postal_code, tracking_number) => {
        const [rows] = await db.query('INSERT INTO shipping (order_id, address, city, postal_code, tracking_number) VALUES (?,?,?,?,?)',[order_id, address, city, postal_code, tracking_number])
        return rows.insertId;
    },

    updateShipment: async (id, order_id, address, city, postal_code, tracking_number) => {
        const [rows] = await db.query('UPDATE shipping SET order_id=?, address=?, city=?, postal_code=?, tracking_number=? WHERE id=?', [order_id, address, city, postal_code, tracking_number, id])
        return rows.affectedRows;
    }
}

module.exports = Shipping;