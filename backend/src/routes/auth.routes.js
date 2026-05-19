const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const { loginValidator } = require('../validators/auth.validator');
const validateRequest = require('../validators/requestValidator');

router.post('/login', loginValidator, validateRequest, authController.login);

module.exports = router;
