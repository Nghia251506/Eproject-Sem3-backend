const express = require('express');
const router = express.Router();
const themesController = require('../controllers/themesController');

/**
 * @swagger
 * /themes:
 *   get:
 *     summary: Get current theme settings
 *     tags: [Themes]
 *     responses:
 *       200:
 *         description: Theme settings
 */
router.get('/', themesController.getTheme);

/**
 * @swagger
 * /themes:
 *   put:
 *     summary: Update theme settings
 *     tags: [Themes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mau_chinh:
 *                 type: string
 *               mau_phu:
 *                 type: string
 *     responses:
 *       200:
 *         description: Theme updated successfully
 */
router.put('/', themesController.updateTheme);

module.exports = router;
