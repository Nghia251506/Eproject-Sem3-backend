const Location = require('../models/locationModel');

// Get all locations
const getAllLocation = async (req, res) => {
    try {
        const locations = await Location.getAllLocation();
        res.json(locations);
    } catch (error) {
        console.error('Error fetching locations:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get location by id
const getLocationById = async (req, res) => {
    try {
        const { id } = req.params;
        const location = await Location.getLocationById(id);
        if (!location) return res.status(404).json({ message: 'Location not found' });
        res.json(location);
    } catch (error) {
        console.error('Error fetching location:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update location
const updateLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, address, workshop, phone, open_hours } = req.body;
        const updated = await Location.updateLocation(id, name, address, workshop, phone, open_hours);
        if (!updated) return res.status(404).json({ message: 'Location not found' });
        res.json({ message: 'Location updated successfully' });
    } catch (error) {
        console.error('Error updating location:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add location
const addLocation = async (req, res) => {
    try {
        const { name, address, workshop, phone, open_hours } = req.body;
        const id = await Location.addLocation(name, address, workshop, phone, open_hours);
        res.status(201).json({ message: 'Location added successfully', id });
    } catch (error) {
        console.error('Error adding location:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete location
const deleteLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Location.deleteLocation(id);
        if (!deleted) return res.status(404).json({ message: 'Location not found' });
        res.json({ message: 'Location deleted successfully' });
    } catch (error) {
        console.error('Error deleting location:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllLocation,
    getLocationById,
    updateLocation,
    addLocation,
    deleteLocation
};