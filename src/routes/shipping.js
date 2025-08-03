const express = require('express');
const router = express.Router();
const shipController = require('../controllers/shippingController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Shipping:
 *       type: object
 *       required:
 *         - order_id
 *         - address
 *         - city
 *       properties:
 *         id:
 *           type: integer
 *           description: Shipping ID
 *         order_id:
 *           type: integer
 *           description: Order ID
 *         address:
 *           type: string
 *           description: Shipping address
 *         city:
 *           type: string
 *           description: City
 *         postal_code:
 *           type: string
 *           description: Postal code
 *         tracking_number:
 *           type: string
 *           description: Tracking number
 */

/**
 * @swagger
 * /shipping/list:
 *   get:
 *     summary: Get all shipments
 *     tags: [Shipping]
 *     responses:
 *       200:
 *         description: List of shipments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Shipping'
 */
router.get('/list', shipController.getAllShipments);

/**
 * @swagger
 * /shipping/add:
 *   post:
 *     summary: Create a new shipment
 *     tags: [Shipping]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Shipping'
 *     responses:
 *       201:
 *         description: Shipment created successfully
 */
router.post('/add', shipController.addShipment);

/**
 * @swagger
 * /shipping/{id}:
 *   put:
 *     summary: Update a shipment
 *     tags: [Shipping]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Shipment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Shipping'
 *     responses:
 *       200:
 *         description: Shipment updated successfully
 *       404:
 *         description: Shipment not found
 */
router.put('/:id', shipController.updateShipment);

module.exports = router;