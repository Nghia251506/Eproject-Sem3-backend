const express = require('express');
const router = express.Router();
const aboutController = require('../controllers/aboutController');

router.get('/', aboutController.getAllAbouts);
router.put('/', aboutController.updateAbout);

module.exports = router;
