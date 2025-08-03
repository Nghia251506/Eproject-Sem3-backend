const express = require('express');
const router = express.Router();
const pressController = require('../controllers/pressController');

// Get all press entries
router.get('/', pressController.getAllPresses);

// Get press entry by id
router.get('/:id', pressController.getPressById);

// Create new press entry
router.post('/', pressController.createPress);

// Update press entry
router.put('/:id', pressController.updatePress);

// Delete press entry
router.delete('/:id', pressController.deletePress);

module.exports = router;
