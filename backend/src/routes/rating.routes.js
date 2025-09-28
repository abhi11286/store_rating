const express = require('express');
const { body, param, query } = require('express-validator');
const auth = require('../middleware/auth.middleware');
const ratingController = require('../controllers/rating.controller');

const router = express.Router();

// Validation middleware
const validateSubmitRating = [
  body('storeId')
    .isUUID()
    .withMessage('Invalid store ID'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be an integer between 1 and 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Comment cannot exceed 1000 characters')
];

const validateQueryParams = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
];

// Protected routes (require authentication)
router.use(auth());

// Submit or update a rating
router.post('/', validateSubmitRating, ratingController.submitRating);

// Get ratings for a store
router.get(
  '/store/:storeId', 
  [
    param('storeId').isUUID().withMessage('Invalid store ID'),
    ...validateQueryParams
  ], 
  ratingController.getStoreRatings
);

// Get ratings by a user
router.get(
  '/user/:userId', 
  [
    param('userId').isUUID().withMessage('Invalid user ID'),
    ...validateQueryParams
  ],
  ratingController.getUserRatings
);

// Delete a rating
router.delete(
  '/:id',
  param('id').isUUID().withMessage('Invalid rating ID'),
  ratingController.deleteRating
);

module.exports = router;
