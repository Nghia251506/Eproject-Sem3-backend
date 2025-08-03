const express = require('express');
const router = express.Router();
const bestSellerProductsController = require('../controllers/bestSellerProductsController');

/**
 * @swagger
 * components:
 *   schemas:
 *     BestSellerProduct:
 *       type: object
 *       properties:
 *         bestseller_id:
 *           type: integer
 *           description: Best seller entry ID
 *         product_id:
 *           type: integer
 *           description: Product ID
 *         product_name:
 *           type: string
 *           description: Product name
 *         image_url:
 *           type: string
 *           description: First image URL of the product
 *         display_order:
 *           type: integer
 *           description: Display order of the best seller product
 */

/**
 * @swagger
 * /bestSellerProducts/list:
 *   get:
 *     summary: Get all best seller products
 *     tags: [BestSellerProducts]
 *     responses:
 *       200:
 *         description: List of best seller products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BestSellerProduct'
 */
router.get('/', bestSellerProductsController.getAllBestSellerProducts);

/**
 * @swagger
 * /bestSellerProducts/add:
 *   post:
 *     summary: Add a product to best sellers
 *     tags: [BestSellerProducts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: integer
 *             required:
 *               - product_id
 *     responses:
 *       201:
 *         description: Best seller added successfully
 */
router.post('/', bestSellerProductsController.addBestSellerProduct);

/**
 * @swagger
 * /bestSellerProducts/{product_id}:
 *   delete:
 *     summary: Remove a product from best sellers
 *     tags: [BestSellerProducts]
 *     parameters:
 *       - in: path
 *         name: product_id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Best seller removed successfully
 */
router.delete('/:product_id', bestSellerProductsController.deleteBestSellerProduct);

/**
 * @swagger
 * /bestSellerProducts/{product_id}:
 *   put:
 *     summary: Update display order of a best seller product
 *     tags: [BestSellerProducts]
 *     parameters:
 *       - in: path
 *         name: product_id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newOrder:
 *                 type: integer
 *             required:
 *               - newOrder
 *     responses:
 *       200:
 *         description: Display order updated successfully
 */
router.put('/', bestSellerProductsController.updateDisplayOrder);

module.exports = router;
