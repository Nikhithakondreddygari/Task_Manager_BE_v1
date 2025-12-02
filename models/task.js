module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    projectId: { type: DataTypes.INTEGER },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    priority: { type: DataTypes.ENUM('low','medium','high'), defaultValue: 'medium' },
    status: { type: DataTypes.ENUM('todo','inprogress','done'), defaultValue: 'todo' }
  }, { tableName: 'tasks', timestamps: true });

  return Task;
};
