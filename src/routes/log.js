const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController')

/**
 * @swagger
 * components:
 *   schemas:
 *     Log:
 *       type: object
 *       required:
 *         - user_id
 *         - action
 *       properties:
 *         id:
 *           type: integer
 *           description: Log ID
 *         user_id:
 *           type: integer
 *           description: User ID who performed the action
 *         action:
 *           type: string
 *           description: Action performed
 *         ip_address:
 *           type: string
 *           description: IP address of the user
 *         created_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /logs/list:
 *   get:
 *     summary: Get all logs
 *     tags: [Logs]
 *     responses:
 *       200:
 *         description: List of logs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Log'
 */
router.get('/list', logController.getAllLogs)

/**
 * @swagger
 * /logs/add:
 *   post:
 *     summary: Add new log
 *     tags: [Logs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Log'
 *     responses:
 *       201:
 *         description: Log added successfully
 */
router.post('/add', logController.addLog)

/**
 * @swagger
 * /logs/{id}:
 *   put:
 *     summary: Update a log
 *     tags: [Logs]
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
 *             $ref: '#/components/schemas/Log'
 *     responses:
 *       200:
 *         description: Log updated successfully
 *   delete:
 *     summary: Delete a log
 *     tags: [Logs]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Log deleted successfully
 */
router.put('/:id', logController.updateLog)
router.delete('/:id', logController.deleteLog)

module.exports = router