const { Store, Rating, User } = require('../models');
const { 
  NotFoundError, 
  ForbiddenError,
  BadRequestError
} = require('../utils/errors');
const { Op } = require('sequelize');

// @desc    Get all stores
// @route   GET /api/stores
// @access  Private
exports.getStores = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', minRating, maxRating } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = {
      isActive: true,
      [Op.or]: [
        { name: { [Op.iLike]: `%${search}%` } },
        { address: { [Op.iLike]: `%${search}%` } }
      ]
    };
    
    // Filter by rating if provided
    const ratingFilter = {};
    if (minRating) ratingFilter[Op.gte] = parseFloat(minRating);
    if (maxRating) ratingFilter[Op.lte] = parseFloat(maxRating);
    
    if (Object.keys(ratingFilter).length > 0) {
      whereClause.averageRating = ratingFilter;
    }
    
    const { count, rows: stores } = await Store.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email']
        }
      ],
      attributes: {
        include: [
          [
            Store.sequelize.literal('(SELECT AVG(rating) FROM ratings WHERE ratings.storeId = Store.id)'),
            'averageRating'
          ],
          [
            Store.sequelize.literal('(SELECT COUNT(*) FROM ratings WHERE ratings.storeId = Store.id)'),
            'totalRatings'
          ]
        ]
      },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['name', 'ASC']]
    });
    
    // Format the response to include user's own rating if exists
    let formattedStores = stores.map(store => store.toJSON());
    
    if (req.user) {
      const userRatings = await Rating.findAll({
        where: { userId: req.user.id },
        attributes: ['storeId', 'rating']
      });
      
      const userRatingsMap = userRatings.reduce((acc, rating) => {
        acc[rating.storeId] = rating.rating;
        return acc;
      }, {});
      
      formattedStores = formattedStores.map(store => ({
        ...store,
        userRating: userRatingsMap[store.id] || null
      }));
    }
    
    res.status(200).json({
      status: 'success',
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      },
      data: {
        stores: formattedStores
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single store
// @route   GET /api/stores/:id
// @access  Private
exports.getStore = async (req, res, next) => {
  try {
    const store = await Store.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email']
        },
        {
          model: Rating,
          as: 'ratings',
          include: [{
            model: User,
            attributes: ['id', 'name', 'email']
          }],
          order: [['createdAt', 'DESC']],
          limit: 10
        }
      ],
      attributes: {
        include: [
          [
            Store.sequelize.literal('(SELECT AVG(rating) FROM ratings WHERE ratings.storeId = Store.id)'),
            'averageRating'
          ],
          [
            Store.sequelize.literal('(SELECT COUNT(*) FROM ratings WHERE ratings.storeId = Store.id)'),
            'totalRatings'
          ]
        ]
      }
    });

    if (!store) {
      throw new NotFoundError('Store not found');
    }
    
    // Add user's own rating if exists
    let formattedStore = store.toJSON();
    
    if (req.user) {
      const userRating = await Rating.findOne({
        where: { 
          storeId: store.id,
          userId: req.user.id 
        },
        attributes: ['id', 'rating', 'comment']
      });
      
      formattedStore.userRating = userRating || null;
    }

    res.status(200).json({
      status: 'success',
      data: {
        store: formattedStore
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create store (Admin only)
// @route   POST /api/stores
// @access  Private/Admin
exports.createStore = async (req, res, next) => {
  try {
    const { name, address, email, phone, ownerId } = req.body;
    
    // Check if owner exists and is a store owner
    if (ownerId) {
      const owner = await User.findByPk(ownerId);
      if (!owner || owner.role !== 'store_owner') {
        throw new BadRequestError('Owner must be a valid store owner');
      }
    }
    
    const store = await Store.create({
      name,
      address,
      email,
      phone,
      ownerId: ownerId || req.user.id
    });
    
    res.status(201).json({
      status: 'success',
      data: {
        store
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update store (Admin or Store Owner)
// @route   PUT /api/stores/:id
// @access  Private/Admin or StoreOwner
exports.updateStore = async (req, res, next) => {
  try {
    const { name, address, email, phone, isActive, ownerId } = req.body;
    
    const store = await Store.findByPk(req.params.id);
    if (!store) {
      throw new NotFoundError('Store not found');
    }
    
    // Check if user is authorized to update this store
    if (req.user.role === 'store_owner' && store.ownerId !== req.user.id) {
      throw new ForbiddenError('Not authorized to update this store');
    }
    
    // Check if new owner exists and is a store owner
    if (ownerId && ownerId !== store.ownerId) {
      if (req.user.role !== 'admin') {
        throw new ForbiddenError('Only admin can change store ownership');
      }
      
      const newOwner = await User.findByPk(ownerId);
      if (!newOwner || newOwner.role !== 'store_owner') {
        throw new BadRequestError('New owner must be a valid store owner');
      }
    }
    
    // Update store
    const updatedStore = await store.update({
      name: name || store.name,
      address: address || store.address,
      email: email || store.email,
      phone: phone !== undefined ? phone : store.phone,
      isActive: isActive !== undefined ? isActive : store.isActive,
      ownerId: ownerId || store.ownerId
    });
    
    res.status(200).json({
      status: 'success',
      data: {
        store: updatedStore
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete store (Admin only)
// @route   DELETE /api/stores/:id
// @access  Private/Admin
exports.deleteStore = async (req, res, next) => {
  try {
    const store = await Store.findByPk(req.params.id);
    
    if (!store) {
      throw new NotFoundError('Store not found');
    }
    
    // Soft delete the store
    await store.destroy();
    
    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};
