const { DataTypes } = require('sequelize');
const { sequelize } = require('../utils/db');

const User = require('./user')(sequelize, DataTypes);
const OtpCode = require('./otp_code')(sequelize, DataTypes);
const Role = require('./role')(sequelize, DataTypes);
const Tenant = require('./tenant')(sequelize, DataTypes);
const Project = require('./project')(sequelize, DataTypes);
const Task = require('./task')(sequelize, DataTypes);
const Client = require('./client')(sequelize, DataTypes);
const Employee = require('./employee')(sequelize, DataTypes);
const RefreshToken = require('./refresh_token')(sequelize, DataTypes);
User.hasMany(RefreshToken, { foreignKey: 'userId' });
RefreshToken.belongsTo(User, { foreignKey: 'userId' });

// Associations
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId' });

Tenant.hasMany(User, { foreignKey: 'tenantId' });
User.belongsTo(Tenant, { foreignKey: 'tenantId' });

User.hasMany(OtpCode, { foreignKey: 'userId' });
OtpCode.belongsTo(User, { foreignKey: 'userId' });

Tenant.hasMany(Project, { foreignKey: 'tenantId' });
Project.belongsTo(Tenant, { foreignKey: 'tenantId' });

Project.hasMany(Task, { foreignKey: 'projectId' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

Tenant.hasMany(Client, { foreignKey: 'tenantId' });
Client.belongsTo(Tenant, { foreignKey: 'tenantId' });

Tenant.hasMany(Employee, { foreignKey: 'tenantId' });
Employee.belongsTo(Tenant, { foreignKey: 'tenantId' });

module.exports = { sequelize, User, OtpCode, Role, Tenant, Project, Task, Client, Employee };
