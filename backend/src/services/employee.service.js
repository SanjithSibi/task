const { Op } = require('sequelize');
const { Employee, Department } = require('../models');

const employeeInclude = [{ model: Department, as: 'department', attributes: ['id', 'name'] }];

const listEmployees = async ({ page = 1, limit = 10, search, status, departmentId }) => {
  const where = {};
  const offset = (Number(page) - 1) * Number(limit);

  if (search) {
    where[Op.or] = [
      { employeeId: { [Op.like]: `%${search}%` } },
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { mobileNumber: { [Op.like]: `%${search}%` } }
    ];
  }

  if (status) {
    where.status = status;
  }

  if (departmentId) {
    where.departmentId = departmentId;
  }

  const { rows, count } = await Employee.findAndCountAll({
    where,
    include: employeeInclude,
    order: [['createdAt', 'DESC']],
    limit: Number(limit),
    offset
  });

  return {
    employees: rows,
    meta: {
      page: Number(page),
      limit: Number(limit),
      total: count,
      totalPages: Math.ceil(count / Number(limit))
    }
  };
};

const getEmployee = async (id) => {
  const employee = await Employee.findByPk(id, { include: employeeInclude });

  if (!employee) {
    const err = new Error('Employee not found');
    err.statusCode = 404;
    throw err;
  }

  return employee;
};

const assertUniqueEmployeeFields = async ({ employeeId, email }, excludedId = null) => {
  const or = [];

  if (employeeId) or.push({ employeeId });
  if (email) or.push({ email });

  if (!or.length) return;

  const where = { [Op.or]: or };

  if (excludedId) {
    where.id = { [Op.ne]: excludedId };
  }

  const existing = await Employee.findOne({ where });

  if (existing) {
    const field = existing.email === email ? 'email' : 'employeeId';
    const err = new Error(`Employee ${field} already exists`);
    err.statusCode = 409;
    throw err;
  }
};

const createEmployee = async (payload) => {
  await assertUniqueEmployeeFields(payload);
  const employee = await Employee.create(payload);
  return getEmployee(employee.id);
};

const updateEmployee = async (id, payload) => {
  const employee = await getEmployee(id);
  await assertUniqueEmployeeFields(payload, id);
  await employee.update(payload);
  return getEmployee(id);
};

const deleteEmployee = async (id) => {
  const employee = await getEmployee(id);
  await employee.destroy();
};

const listDepartments = () => Department.findAll({ order: [['name', 'ASC']] });

module.exports = {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  listDepartments
};
