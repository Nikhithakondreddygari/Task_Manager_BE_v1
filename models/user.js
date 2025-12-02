module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    name: { type: DataTypes.STRING },
    roleId: { type: DataTypes.INTEGER },
    tenantId: { type: DataTypes.INTEGER },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    isEmailVerified: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, { tableName: 'users', timestamps: true });

  return User;
};
