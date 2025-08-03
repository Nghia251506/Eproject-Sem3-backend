const express = require("express")
const router = express.Router()
const SizeController = require("../controllers/sizeController")

/**
 * @swagger
 * components:
 *   schemas:
 *     Size:
 *       type: object
 *       required:
 *         - name
 *         - width
 *         - height
 *       properties:
 *         id:
 *           type: integer
 *           description: Size ID
 *         name:
 *           type: string
 *           description: Size name
 *         width:
 *           type: number
 *           description: Width in centimeters
 *         height:
 *           type: number
 *           description: Height in centimeters
 *         depth:
 *           type: number
 *           description: Depth in centimeters
 */

/**
 * @swagger
 * /sizes:
 *   get:
 *     summary: Get all sizes
 *     tags: [Sizes]
 *     responses:
 *       200:
 *         description: List of sizes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Size'
 *   post:
 *     summary: Create a new size
 *     tags: [Sizes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Size'
 *     responses:
 *       201:
 *         description: Size created successfully
 * 
 * /sizes/{id}:
 *   put:
 *     summary: Update a size
 *     tags: [Sizes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Size ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Size'
 *     responses:
 *       200:
 *         description: Size updated successfully
 *   delete:
 *     summary: Delete a size
 *     tags: [Sizes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Size ID
 *     responses:
 *       200:
 *         description: Size deleted successfully
 */

router.get("/", SizeController.getAllSizes)
router.post("/", SizeController.addSize)
router.put("/:id", SizeController.updateSize)
router.delete("/:id", SizeController.deleteSize)

module.exports = router