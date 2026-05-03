const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

const { authorizeRoles } = require('../middleware/authMiddleware');

 //AUTH ROUTES
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

module.exports = router;