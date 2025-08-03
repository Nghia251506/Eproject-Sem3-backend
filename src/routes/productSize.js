const express = require("express");
const router = express.Router();
const productSizeController = require("../controllers/productSizeController");

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductSize:
 *       type: object
 *       required:
 *         - product_id
 *         - size_id
 *         - quantity
 *       properties:
 *         id:
 *           type: integer
 *           description: Product Size ID
 *         product_id:
 *           type: integer
 *           description: Product ID
 *         size_id:
 *           type: integer
 *           description: Size ID
 *         quantity:
 *           type: integer
 *           description: Available quantity for this size
 */

/**
 * @swagger
 * /productSize:
 *   get:
 *     summary: Get all product sizes
 *     tags: [Product Sizes]
 *     responses:
 *       200:
 *         description: List of product sizes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProductSize'
 * 
 *   post:
 *     summary: Add new product size
 *     tags: [Product Sizes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductSize'
 *     responses:
 *       201:
 *         description: Product size added successfully
 * 
 * /productSize/{id}:
 *   put:
 *     summary: Update product size
 *     tags: [Product Sizes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Product Size ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductSize'
 *     responses:
 *       200:
 *         description: Product size updated successfully
 *       404:
 *         description: Product size not found
 */

router.get("/:product_id", productSizeController.getProductSizesByProductId);
router.post("/", productSizeController.addProductSize);
router.put("/:id", productSizeController.updateProductSize);
router.delete("/:id", productSizeController.deleteProductSize);

module.exports = router;