module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tenantId: { type: DataTypes.INTEGER },
    userId: { type: DataTypes.INTEGER },
    skills: { type: DataTypes.JSON },
    workload: { type: DataTypes.INTEGER, defaultValue: 0 }
  }, { tableName: 'employees', timestamps: true });

  return Employee;
};
