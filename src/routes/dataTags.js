const express = require('express');
const router = express.Router();
const dataTagController = require('../controllers/dataTagController');

// Get all data tags
router.get('/', dataTagController.getAllDataTags);

// Get data tags by tag_id
router.get('/tag/:tag_id', dataTagController.getDataTagsByTagId);

// Get single data tag by id
router.get('/:id', dataTagController.getDataTagById);

// Create a new data tag
router.post('/', dataTagController.createDataTag);

// Update a data tag by id
router.put('/:id', dataTagController.updateDataTag);

// Delete a data tag by id
router.delete('/:id', dataTagController.deleteDataTag);

module.exports = router;
