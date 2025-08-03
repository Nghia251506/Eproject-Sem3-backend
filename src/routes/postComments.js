const express = require('express');
const router = express.Router();
const postCommentController = require('../controllers/postCommentController');

// Get comments by post ID
router.get('/post/:post_id', postCommentController.getCommentsByPostId);

// Get a comment by id
router.get('/:id', postCommentController.getCommentById);

// Create a new comment
router.post('/', postCommentController.createComment);

// Update a comment by id
router.put('/:id', postCommentController.updateComment);

// Delete a comment by id
router.delete('/:id', postCommentController.deleteComment);

module.exports = router;
