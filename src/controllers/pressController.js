const Press = require('../models/pressModel');

// Get all press entries
const getAllPresses = async (req, res) => {
  try {
    const items = await Press.getAllPresses();
    res.json(items);
  } catch (error) {
    console.error('Error fetching press entries:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get a press entry by ID
const getPressById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Press.getPressById(id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (error) {
    console.error('Error fetching press entry:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new press entry
const createPress = async (req, res) => {
  try {
    const { link, img } = req.body;
    if (!link || !img) return res.status(400).json({ message: 'Missing link or img' });
    const id = await Press.createPress(link, img);
    res.status(201).json({ message: 'Created', id });
  } catch (error) {
    console.error('Error creating press entry:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a press entry
const updatePress = async (req, res) => {
  try {
    const { id } = req.params;
    const { link, img } = req.body;
    if (!link || !img) return res.status(400).json({ message: 'Missing link or img' });
    const affected = await Press.updatePress(id, link, img);
    if (!affected) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Updated' });
  } catch (error) {
    console.error('Error updating press entry:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a press entry
const deletePress = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await Press.deletePress(id);
    if (!affected) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Error deleting press entry:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllPresses, getPressById, createPress, updatePress, deletePress };
