const router = require('express').Router();
const employeeController = require('../controllers/employee.controller');
const { authenticate } = require('../middleware/auth.middleware');
const validateRequest = require('../validators/requestValidator');
const {
  employeeIdParam,
  employeeCreateValidator,
  employeeUpdateValidator,
  employeeListValidator
} = require('../validators/employee.validator');

router.use(authenticate);

router.get('/listDepartments', employeeController.listDepartments);
router.get('/listEmployees', employeeListValidator, validateRequest, employeeController.listEmployees);
router.get('/getEmployee/:id', employeeIdParam, validateRequest, employeeController.getEmployee);
router.post('/createEmployee', employeeCreateValidator, validateRequest, employeeController.createEmployee);
router.put('/updateEmployee/:id', employeeUpdateValidator, validateRequest, employeeController.updateEmployee);
router.delete('/deleteEmployee/:id', employeeIdParam, validateRequest, employeeController.deleteEmployee);

module.exports = router;
