const { Rating, Store, User } = require('../models');
const { 
  NotFoundError, 
  BadRequestError,
  ForbiddenError
} = require('../utils/errors');
const { Op } = require('sequelize');

// @desc    Submit or update a rating
// @route   POST /api/ratings
// @access  Private
exports.submitRating = async (req, res, next) => {
  try {
    const { storeId, rating, comment } = req.body;
    
    // Check if store exists and is active
    const store = await Store.findByPk(storeId);
    if (!store || !store.isActive) {
      throw new NotFoundError('Store not found or inactive');
    }
    
    // Check if user is trying to rate their own store
    if (req.user.role === 'store_owner' && store.ownerId === req.user.id) {
      throw new ForbiddenError('Cannot rate your own store');
    }
    
    // Check if user has already rated this store
    let userRating = await Rating.findOne({
      where: {
        userId: req.user.id,
        storeId
      }
    });
    
    if (userRating) {
      // Update existing rating
      userRating = await userRating.update({
        rating,
        comment: comment || userRating.comment
      });
    } else {
      // Create new rating
      userRating = await Rating.create({
        userId: req.user.id,
        storeId,
        rating,
        comment
      });
    }
    
    // Update store's average rating
    await store.updateAverageRating();
    
    res.status(200).json({
      status: 'success',
      data: {
        rating: userRating
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get ratings for a store
// @route   GET /api/ratings/store/:storeId
// @access  Private
exports.getStoreRatings = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    // Check if store exists
    const store = await Store.findByPk(storeId);
    if (!store) {
      throw new NotFoundError('Store not found');
    }
    
    // Check if user is authorized (admin or store owner)
    const isAuthorized = req.user.role === 'admin' || 
                        (req.user.role === 'store_owner' && store.ownerId === req.user.id);
    
    const whereClause = { storeId };
    
    // If not authorized, only show user's own ratings
    if (!isAuthorized) {
      whereClause.userId = req.user.id;
    }
    
    const { count, rows: ratings } = await Rating.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });
    
    res.status(200).json({
      status: 'success',
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      },
      data: {
        ratings
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get ratings by a user
// @route   GET /api/ratings/user/:userId
// @access  Private/Admin or Self
exports.getUserRatings = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    // Check if authorized (admin or self)
    if (req.user.role !== 'admin' && req.user.id !== userId) {
      throw new ForbiddenError('Not authorized to view these ratings');
    }
    
    const { count, rows: ratings } = await Rating.findAndCountAll({
      where: { userId },
      include: [
        {
          model: Store,
          attributes: ['id', 'name', 'address']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });
    
    res.status(200).json({
      status: 'success',
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      },
      data: {
        ratings
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a rating (Admin or rating owner)
// @route   DELETE /api/ratings/:id
// @access  Private
exports.deleteRating = async (req, res, next) => {
  try {
    const rating = await Rating.findByPk(req.params.id);
    
    if (!rating) {
      throw new NotFoundError('Rating not found');
    }
    
    // Check if user is authorized (admin or rating owner)
    if (req.user.role !== 'admin' && rating.userId !== req.user.id) {
      throw new ForbiddenError('Not authorized to delete this rating');
    }
    
    const storeId = rating.storeId;
    await rating.destroy();
    
    // Update store's average rating
    const store = await Store.findByPk(storeId);
    if (store) {
      await store.updateAverageRating();
    }
    
    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
