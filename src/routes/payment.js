const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController')

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required:
 *         - order_id
 *         - payment_method
 *       properties:
 *         id:
 *           type: integer
 *           description: Payment ID
 *         order_id:
 *           type: integer
 *           description: Order ID
 *         payment_method:
 *           type: string
 *           description: Payment method (e.g. credit card, cash)
 *         status:
 *           type: string
 *           description: Payment status
 *         created_at:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /payments/list:
 *   get:
 *     summary: Get all payments
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: List of payments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Payment'
 */
router.get('/list', paymentController.getAllPayments)

/**
 * @swagger
 * /payments/add:
 *   post:
 *     summary: Create a new payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       201:
 *         description: Payment created successfully
 */
router.post('/add', paymentController.addPayment)

/**
 * @swagger
 * /payments/{id}:
 *   put:
 *     summary: Update a payment
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       200:
 *         description: Payment updated successfully
 *       404:
 *         description: Payment not found
 */
router.put('/:id', paymentController.updatePayment)

module.exports = router;