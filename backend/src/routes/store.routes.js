const express = require('express');
const { body, param, query } = require('express-validator');
const auth = require('../middleware/auth.middleware');
const storeController = require('../controllers/store.controller');

const router = express.Router();

// Validation middleware
const validateCreateStore = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('address')
    .isLength({ min: 5, max: 400 })
    .withMessage('Address must be between 5 and 400 characters'),
  body('email')
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail(),
  body('phone')
    .optional({ nullable: true })
    .matches(/^[\d\s\-+()]+$/)
    .withMessage('Please provide a valid phone number'),
  body('ownerId')
    .optional()
    .isUUID()
    .withMessage('Invalid owner ID')
];

const validateUpdateStore = [
  param('id').isUUID().withMessage('Invalid store ID'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('address')
    .optional()
    .isLength({ min: 5, max: 400 })
    .withMessage('Address must be between 5 and 400 characters'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail(),
  body('phone')
    .optional({ nullable: true })
    .matches(/^[\d\s\-+()]+$/)
    .withMessage('Please provide a valid phone number'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  body('ownerId')
    .optional()
    .isUUID()
    .withMessage('Invalid owner ID')
];

const validateQueryParams = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('search').optional().trim(),
  query('minRating').optional().isFloat({ min: 1, max: 5 }).withMessage('Minimum rating must be between 1 and 5'),
  query('maxRating').optional().isFloat({ min: 1, max: 5 }).withMessage('Maximum rating must be between 1 and 5')
];

// Public routes (with optional authentication)
router.get('/', validateQueryParams, storeController.getStores);
router.get('/:id', storeController.getStore);

// Protected routes
router.use(auth());

// Admin only routes
router.post('/', auth('admin'), validateCreateStore, storeController.createStore);
router.put('/:id', auth(['admin', 'store_owner']), validateUpdateStore, storeController.updateStore);
router.delete('/:id', auth('admin'), storeController.deleteStore);

module.exports = router;
