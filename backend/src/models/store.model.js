const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Store = sequelize.define('Store', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Store name cannot be empty.'
        },
        len: {
          args: [2, 100],
          msg: 'Store name must be between 2 and 100 characters long.'
        }
      }
    },
    address: {
      type: DataTypes.STRING(400),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Address cannot be empty.'
        },
        len: {
          args: [5, 400],
          msg: 'Address must be between 5 and 400 characters long.'
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: {
          msg: 'Please provide a valid email address.'
        }
      }
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
      validate: {
        is: {
          args: /^[\d\s\-+()]+$/,
          msg: 'Please provide a valid phone number.'
        }
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    averageRating: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 5
      }
    }
  }, {
    timestamps: true,
    tableName: 'stores',
    defaultScope: {
      attributes: {
        include: [
          [sequelize.literal('(SELECT AVG(rating) FROM ratings WHERE ratings.storeId = Store.id)'), 'averageRating']
        ]
      }
    }
  });

  Store.associate = function(models) {
    Store.belongsTo(models.User, {
      foreignKey: 'ownerId',
      as: 'owner',
      onDelete: 'CASCADE'
    });
    
    Store.hasMany(models.Rating, {
      foreignKey: 'storeId',
      as: 'ratings',
      onDelete: 'CASCADE'
    });
  };

  // Instance method to update average rating
  Store.prototype.updateAverageRating = async function() {
    const result = await this.sequelize.models.Rating.findOne({
      attributes: [
        [this.sequelize.fn('AVG', this.sequelize.col('rating')), 'averageRating']
      ],
      where: { storeId: this.id },
      raw: true
    });

    this.averageRating = parseFloat(result.averageRating) || 0;
    await this.save();
    return this.averageRating;
  };

  return Store;
};
