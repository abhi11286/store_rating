const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { UnauthorizedError, ForbiddenError } = require('../utils/errors');

const auth = (roles = []) => {
  // Convert roles to array if it's a string
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return [
    // Authenticate token
    async (req, res, next) => {
      try {
        // Get token from header
        const authHeader = req.header('Authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
          throw new UnauthorizedError('No token provided');
        }

        const token = authHeader.replace('Bearer ', '');
        
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Get user from the token
        const user = await User.findByPk(decoded.id, {
          attributes: { include: ['password'] },
          include: [
            {
              model: User.sequelize.models.Store,
              as: 'ownedStores',
              attributes: ['id']
            }
          ]
        });

        if (!user || !user.isActive) {
          throw new UnauthorizedError('User not found or inactive');
        }

        // Check if user role is required for the route
        if (roles.length && !roles.includes(user.role)) {
          throw new ForbiddenError('Insufficient permissions');
        }

        // Add user from payload
        req.user = user;
        next();
      } catch (error) {
        if (error.name === 'JsonWebTokenError') {
          next(new UnauthorizedError('Invalid token'));
        } else if (error.name === 'TokenExpiredError') {
          next(new UnauthorizedError('Token expired'));
        } else {
          next(error);
        }
      }
    },
    
    // Check if user is the owner of the resource (for store owners)
    async (req, res, next) => {
      try {
        // Skip if not a store owner
        if (req.user.role !== 'store_owner') return next();
        
        // For store-related routes, check if the store belongs to the user
        if (req.params.storeId) {
          const store = await req.user.getOwnedStores({
            where: { id: req.params.storeId },
            raw: true
          });
          
          if (!store || store.length === 0) {
            throw new ForbiddenError('Not authorized to access this store');
          }
        }
        
        next();
      } catch (error) {
        next(error);
      }
    }
  ];
};

module.exports = auth;
