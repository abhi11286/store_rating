const express = require('express');
const { body, param } = require('express-validator');
const auth = require('../middleware/auth.middleware');
const userController = require('../controllers/user.controller');
const { ROLES } = require('../models/user.model');

const router = express.Router();

// Apply authentication middleware to all routes
router.use(auth('admin'));

// Validation middleware
const validateCreateUser = [
  body('name')
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email')
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be between 8 and 16 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  body('address')
    .optional({ nullable: true })
    .isLength({ max: 400 })
    .withMessage('Address cannot be longer than 400 characters'),
  body('role')
    .optional()
    .isIn(ROLES)
    .withMessage('Invalid role')
];

const validateUpdateUser = [
  param('id').isUUID().withMessage('Invalid user ID'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please include a valid email')
    .normalizeEmail(),
  body('address')
    .optional()
    .isLength({ max: 400 })
    .withMessage('Address cannot be longer than 400 characters'),
  body('role')
    .optional()
    .isIn(ROLES)
    .withMessage('Invalid role'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean')
];

// Admin routes
router.get('/', userController.getUsers);
router.post('/', validateCreateUser, userController.createUser);
router.get('/:id', userController.getUser);
router.put('/:id', validateUpdateUser, userController.updateUser);
router.delete('/:id', userController.deleteUser);

// Store owner routes
router.get('/me/stores', auth('store_owner'), userController.getMyStores);

module.exports = router;
