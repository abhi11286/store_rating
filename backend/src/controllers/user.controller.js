const { User } = require('../models');
const { 
  NotFoundError, 
  ForbiddenError,
  BadRequestError
} = require('../utils/errors');
const { Op } = require('sequelize');

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', role } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {
      [Op.or]: [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ]
    };
    
    if (role) {
      whereClause.role = role;
    }
    
    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      attributes: { exclude: ['password'] },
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
        users
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user (Admin only)
// @route   GET /api/users/:id
// @access  Private/Admin
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: User.sequelize.models.Store,
          as: 'ownedStores',
          attributes: ['id', 'name', 'address', 'averageRating']
        },
        {
          model: User.sequelize.models.Rating,
          as: 'ratings',
          include: [{
            model: User.sequelize.models.Store,
            attributes: ['id', 'name']
          }],
          attributes: ['id', 'rating', 'comment', 'createdAt']
        }
      ]
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create user (Admin only)
// @route   POST /api/users
// @access  Private/Admin
exports.createUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new BadRequestError('Email already in use');
    }
    
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      address,
      role: role || 'user'
    });
    
    // Remove password from output
    user.password = undefined;
    
    res.status(201).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user (Admin only)
// @route   PUT /api/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
  try {
    const { name, email, address, role, isActive } = req.body;
    
    const user = await User.findByPk(req.params.id);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    // Prevent updating own role or status
    if (user.id === req.user.id && (role || isActive !== undefined)) {
      throw new ForbiddenError('You cannot update your own role or status');
    }
    
    // Check if email is already taken
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        throw new BadRequestError('Email already in use');
      }
    }
    
    // Update user
    const updatedUser = await user.update({
      name: name || user.name,
      email: email || user.email,
      address: address || user.address,
      role: role || user.role,
      isActive: isActive !== undefined ? isActive : user.isActive
    });
    
    // Remove password from output
    updatedUser.password = undefined;
    
    res.status(200).json({
      status: 'success',
      data: {
        user: updatedUser
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user (Admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    // Prevent deleting self
    if (user.id === req.user.id) {
      throw new ForbiddenError('You cannot delete your own account');
    }
    
    await user.destroy();
    
    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's stores (Store Owner only)
// @route   GET /api/users/me/stores
// @access  Private/StoreOwner
exports.getMyStores = async (req, res, next) => {
  try {
    const stores = await req.user.getOwnedStores({
      include: [
        {
          model: User.sequelize.models.Rating,
          as: 'ratings',
          include: [{
            model: User,
            attributes: ['id', 'name', 'email']
          }],
          attributes: ['id', 'rating', 'comment', 'createdAt']
        }
      ]
    });
    
    // Calculate average rating for each store
    const storesWithAvgRating = stores.map(store => {
      const storeJson = store.toJSON();
      const ratings = storeJson.ratings || [];
      const totalRatings = ratings.length;
      const sumRatings = ratings.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = totalRatings > 0 ? sumRatings / totalRatings : 0;
      
      return {
        ...storeJson,
        averageRating: parseFloat(averageRating.toFixed(2)),
        totalRatings
      };
    });
    
    res.status(200).json({
      status: 'success',
      results: storesWithAvgRating.length,
      data: {
        stores: storesWithAvgRating
      }
    });
  } catch (error) {
    next(error);
  }
};
