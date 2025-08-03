const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController')

/**
 * @swagger
 * components:
 *   schemas:
 *     Comment:
 *       type: object
 *       required:
 *         - post_id
 *         - user_id
 *         - content
 *       properties:
 *         id:
 *           type: integer
 *           description: Comment ID
 *         post_id:
 *           type: integer
 *           description: Post ID
 *         user_id:
 *           type: integer
 *           description: User ID who made the comment
 *         content:
 *           type: string
 *           description: Comment content
 *         created_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /comments/list:
 *   get:
 *     summary: Get all comments
 *     tags: [Comments]
 *     responses:
 *       200:
 *         description: List of comments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Comment'
 */
router.get('/list', commentController.getAllComments)

/**
 * @swagger
 * /comments/add:
 *   post:
 *     summary: Add new comment
 *     tags: [Comments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Comment'
 *     responses:
 *       201:
 *         description: Comment added successfully
 */
router.post('/add', commentController.addComment)

/**
 * @swagger
 * /comments/{id}:
 *   put:
 *     summary: Update a comment
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Comment'
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       404:
 *         description: Comment not found
 */
router.put('/:id', commentController.updateComment)

module.exports = router;