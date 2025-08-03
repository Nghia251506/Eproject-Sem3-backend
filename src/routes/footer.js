const express = require('express');
const router = express.Router();
const footerController = require('../controllers/footerController');

// Get footer data with images
router.get('/', footerController.getFooterData);

// Update a specific footer (only ID 1 and 2 allowed)
router.put('/:id', footerController.updateFooter);

module.exports = router;
