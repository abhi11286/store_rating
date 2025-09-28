const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Rating = sequelize.define('Rating', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
        isInt: true
      }
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: {
          args: [0, 1000],
          msg: 'Comment cannot exceed 1000 characters.'
        }
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    timestamps: true,
    tableName: 'ratings',
    indexes: [
      {
        unique: true,
        fields: ['userId', 'storeId']
      }
    ]
  });

  Rating.associate = function(models) {
    Rating.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user',
      onDelete: 'CASCADE'
    });
    
    Rating.belongsTo(models.Store, {
      foreignKey: 'storeId',
      as: 'store',
      onDelete: 'CASCADE'
    });
  };

  // Update store's average rating after a rating is created or updated
  const updateStoreRating = async (rating, options) => {
    if (!rating.storeId) return;
    
    const store = await rating.sequelize.models.Store.findByPk(rating.storeId);
    if (store) {
      await store.updateAverageRating();
    }
  };

  // Hooks to update store rating when a rating is created, updated, or deleted
  Rating.afterCreate(updateStoreRating);
  Rating.afterUpdate(updateStoreRating);
  Rating.afterDestroy(updateStoreRating);

  return Rating;
};
