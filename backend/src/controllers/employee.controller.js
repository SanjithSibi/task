const employeeService = require('../services/employee.service');
const { success } = require('../utils/apiResponse');

const listEmployees = async (req, res, next) => {
  try {
    const { employees, meta } = await employeeService.listEmployees(req.query);
    return success(res, 'Employees fetched successfully', employees, 200, meta);
  } catch (err) {
    return next(err);
  }
};

const getEmployee = async (req, res, next) => {
  try {
    const employee = await employeeService.getEmployee(req.params.id);
    return success(res, 'Employee fetched successfully', employee);
  } catch (err) {
    return next(err);
  }
};

const createEmployee = async (req, res, next) => {
  try {
    const employee = await employeeService.createEmployee(req.body);
    return success(res, 'Employee created successfully', employee, 201);
  } catch (err) {
    return next(err);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const employee = await employeeService.updateEmployee(req.params.id, req.body);
    return success(res, 'Employee updated successfully', employee);
  } catch (err) {
    return next(err);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    await employeeService.deleteEmployee(req.params.id);
    return success(res, 'Employee deleted successfully');
  } catch (err) {
    return next(err);
  }
};

const listDepartments = async (req, res, next) => {
  try {
    const departments = await employeeService.listDepartments();
    return success(res, 'Departments fetched successfully', departments);
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  listDepartments
};
