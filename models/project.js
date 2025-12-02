module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define('Project', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tenantId: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    budget: { type: DataTypes.DECIMAL(12,2), defaultValue: 0.0 }
  }, { tableName: 'projects', timestamps: true });

  return Project;
};
