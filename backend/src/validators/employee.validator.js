const { body, param, query } = require('express-validator');

const mobilePattern = /^[6-9]\d{9}$/;

const employeeIdParam = [param('id').isInt({ min: 1 }).withMessage('Valid employee id is required')];

const employeeCreateValidator = [
  body('employeeId').trim().notEmpty().withMessage('Employee ID is required').isLength({ max: 30 }),
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Valid email is required'),
  body('mobileNumber')
    .trim()
    .notEmpty()
    .withMessage('Mobile number is required')
    .matches(mobilePattern)
    .withMessage('Mobile number must be a valid 10 digit Indian mobile number'),
  body('departmentId').isInt({ min: 1 }).withMessage('Valid department is required'),
  body('joiningDate').isISO8601().withMessage('Joining date must be a valid date'),
  body('status').optional().isIn(['ACTIVE', 'INACTIVE']).withMessage('Status must be ACTIVE or INACTIVE')
];

const employeeUpdateValidator = [
  ...employeeIdParam,
  body('employeeId').optional().trim().notEmpty().withMessage('Employee ID cannot be empty').isLength({ max: 30 }),
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty').isLength({ max: 120 }),
  body('email').optional().trim().isEmail().withMessage('Valid email is required'),
  body('mobileNumber')
    .optional()
    .trim()
    .matches(mobilePattern)
    .withMessage('Mobile number must be a valid 10 digit Indian mobile number'),
  body('departmentId').optional().isInt({ min: 1 }).withMessage('Valid department is required'),
  body('joiningDate').optional().isISO8601().withMessage('Joining date must be a valid date'),
  body('status').optional().isIn(['ACTIVE', 'INACTIVE']).withMessage('Status must be ACTIVE or INACTIVE')
];

const employeeListValidator = [
  query('page').optional({ values: 'falsy' }).isInt({ min: 1 }).withMessage('Page must be a positive number'),
  query('limit').optional({ values: 'falsy' }).isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('status').optional({ values: 'falsy' }).isIn(['ACTIVE', 'INACTIVE']).withMessage('Status must be ACTIVE or INACTIVE'),
  query('departmentId').optional({ values: 'falsy' }).isInt({ min: 1 }).withMessage('Department must be valid')
];

module.exports = {
  employeeIdParam,
  employeeCreateValidator,
  employeeUpdateValidator,
  employeeListValidator
};
