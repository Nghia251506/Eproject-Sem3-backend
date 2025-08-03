const express = require('express');
const router = express.Router();
const productSaleController = require('../controllers/productSaleController');

router.get('/', productSaleController.getProductSale);
router.put('/', productSaleController.updateProductSale);

module.exports = router;