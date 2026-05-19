const sequelize = require('../config/database');
const User = require('./user.model');
const Department = require('./department.model');
const Employee = require('./employee.model');

Department.hasMany(Employee, {
  foreignKey: 'departmentId',
  as: 'employees',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE'
});

Employee.belongsTo(Department, {
  foreignKey: 'departmentId',
  as: 'department'
});

module.exports = {
  sequelize,
  User,
  Department,
  Employee
};
