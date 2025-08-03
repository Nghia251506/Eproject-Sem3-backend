const db = require("../db");

const getAllLocation = async () => {
    const [rows] = await db.query("SELECT * FROM location");
    return rows;
};

const getLocationById = async (id) => {
    const [rows] = await db.query("SELECT * FROM location WHERE id = ?", [id]);
    return rows[0];
};

const addLocation = async (name, address, workshop, phone, open_hours) => {
    const [rows] = await db.query("INSERT INTO location (name, address, workshop, phone, open_hours) VALUES (?, ?, ?, ?, ?)", [name, address, workshop, phone, open_hours]);
    return rows.insertId;
};

const updateLocation = async (id, name, address, workshop, phone, open_hours) => {
    const [rows] = await db.query("UPDATE location SET name = ?, address = ?, workshop = ?, phone = ?, open_hours = ? WHERE id = ?", [name, address, workshop, phone, open_hours, id]);
    return rows.affectedRows;
};

const deleteLocation = async (id) => {
    const [rows] = await db.query("DELETE FROM location WHERE id = ?", [id]);
    return rows.affectedRows;
};

module.exports = {
    getAllLocation,
    getLocationById,
    updateLocation,
    addLocation,
    deleteLocation
};