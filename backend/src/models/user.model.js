const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

const ROLES = {
  ADMIN: 'admin',
  STORE_OWNER: 'store_owner',
  USER: 'user'
};

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [20, 60],
          msg: 'Name must be between 20 and 60 characters long.'
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: 'Please provide a valid email address.'
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isStrongPassword(value) {
          if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/.test(value)) {
            throw new Error('Password must be 8-16 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.');
          }
        }
      }
    },
    address: {
      type: DataTypes.STRING(400),
      allowNull: true
    },
    role: {
      type: DataTypes.ENUM(Object.values(ROLES)),
      defaultValue: ROLES.USER,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    timestamps: true,
    tableName: 'users',
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      }
    },
    defaultScope: {
      attributes: { exclude: ['password'] }
    },
    scopes: {
      withPassword: {
        attributes: { include: ['password'] }
      }
    }
  });

  // Instance method to check password
  User.prototype.isValidPassword = async function(password) {
    return await bcrypt.compare(password, this.password);
  };

  // Class methods
  User.associate = function(models) {
    User.hasMany(models.Store, {
      foreignKey: 'ownerId',
      as: 'ownedStores'
    });
    
    User.hasMany(models.Rating, {
      foreignKey: 'userId',
      as: 'ratings'
    });
  };

  // Add role check methods
  User.prototype.isAdmin = function() {
    return this.role === ROLES.ADMIN;
  };

  User.prototype.isStoreOwner = function() {
    return this.role === ROLES.STORE_OWNER;
  };

  User.ROLES = Object.values(ROLES);

  return User;
};
