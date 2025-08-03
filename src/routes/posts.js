const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// Get all posts
router.get('/', postController.getAllPosts);

// Get posts by category id
router.get('/category/:category_id', postController.getPostByCategoryId);

// Get a post by id
router.get('/:id', postController.getPostById);

// Create a new post
router.post('/', postController.createPost);

// Update a post by id
router.put('/:id', postController.updatePost);

// Delete a post by id
router.delete('/:id', postController.deletePost);

module.exports = router;
