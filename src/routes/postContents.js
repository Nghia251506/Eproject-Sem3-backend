const express = require('express');
const router = express.Router();
const postContentController = require('../controllers/postContentController');

// Get all contents for a post by post_id
router.get('/post/:post_id', postContentController.getContentsByPostId);

// Get a single content by id
router.get('/:id', postContentController.getContentById);

// Create new content
router.post('/', postContentController.createContent);

// Update a content by post_id
router.put('/:post_id', postContentController.updateContent);

// Delete a content by id
router.delete('/:id', postContentController.deleteContent);

module.exports = router;
