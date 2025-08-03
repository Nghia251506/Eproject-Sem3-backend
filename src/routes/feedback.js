const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');

// Get all feedbacks
router.get('/', feedbackController.getAllFeedbacks);

// Create a new feedback
router.post('/', feedbackController.createFeedback);

// Update feedback by id
router.put('/:id', feedbackController.updateFeedback);

// Delete feedback by id
router.delete('/:id', feedbackController.deleteFeedback);

module.exports = router;
