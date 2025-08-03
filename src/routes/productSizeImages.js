const express = require("express");
const router = express.Router();
const productSizeImageController = require("../controllers/productSizeImageController");

// Get images by productSizeId
router.get("/:productSizeId", productSizeImageController.getImages);

// Add new image for product size
router.post("/", productSizeImageController.addImage);

// Update image by id
router.put("/:id", productSizeImageController.updateImage);

// Delete image by id
router.delete("/:id", productSizeImageController.deleteImage);

module.exports = router;
