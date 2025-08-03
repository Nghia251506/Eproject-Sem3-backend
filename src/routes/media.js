const express = require('express');
const router = express.Router();
const mediaController = require('../controllers/mediaController')

/**
 * @swagger
 * components:
 *   schemas:
 *     Media:
 *       type: object
 *       required:
 *         - url
 *         - type
 *       properties:
 *         id:
 *           type: integer
 *           description: Media ID
 *         url:
 *           type: string
 *           description: Media URL
 *         type:
 *           type: string
 *           description: Media type (image, video, etc)
 *         product_id:
 *           type: integer
 *           description: Related product ID
 *         user_id:
 *           type: integer
 *           description: Related user ID
 *         post_id:
 *           type: integer
 *           description: Related post ID
 */

/**
 * @swagger
 * /medias/{id}:
 *   get:
 *     summary: Get media by ID
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Media details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Media'
 * 
 *   post:
 *     summary: Create new media
 *     tags: [Media]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Media'
 *     responses:
 *       201:
 *         description: Media created successfully
 * 
 *   put:
 *     summary: Update media
 *     tags: [Media]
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
 *             $ref: '#/components/schemas/Media'
 *     responses:
 *       200:
 *         description: Media updated successfully
 * 
 *   delete:
 *     summary: Delete media
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Media deleted successfully
 */

router.get('/:id', mediaController.getMediaById)
router.post('/', mediaController.addMedia)
router.put('/:id', mediaController.updateMedia)
router.delete('/:id', mediaController.deleteMedia)

module.exports = router