const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

const { protect , authorizeRoles } = require('../middleware/authMiddleware');

 //AUTH ROUTES
router.post('/auth/:register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/:profile', protect, authorizeRoles('admin, user'), authController.getProfile);

module.exports = router;