const router = require('express').Router();
const authRoutes = require('./auth.routes');
const employeeRoutes = require('./employee.routes');

router.use('/auth', authRoutes);
router.use('/employees', employeeRoutes);

module.exports = router;
