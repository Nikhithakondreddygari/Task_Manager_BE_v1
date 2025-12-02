module.exports = (sequelize, DataTypes) => {
  const Tenant = sequelize.define('Tenant', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    settings: { type: DataTypes.JSON, allowNull: true }
  }, { tableName: 'tenants', timestamps: true });

  return Tenant;
};
