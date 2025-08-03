const express = require('express');
const router = express.Router();
const productDetailController = require('../controllers/productDetailController');

router.get('/:product_id', productDetailController.getProductDetail);
router.post('/', productDetailController.createProductDetail);
router.put('/:product_id', productDetailController.updateProductDetail);
router.delete('/:product_id', productDetailController.deleteProductDetail);

module.exports = router;