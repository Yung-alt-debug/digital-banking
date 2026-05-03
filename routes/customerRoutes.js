const express = require('express');
const router = express.Router();

const customerController = require('../controllers/customerController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

//* CUSTOMER ROUTES
// All routes are protected because they involve sensitive personal data
router.post('/customer', protect , authorizeRoles('admin'), customerController.createCustomer);
router.get('/customers', protect, authorizeRoles('admin'), customerController.getAllCustomers);
router.get('/customer/:id', protect, customerController.getCustomerById);
router.put('/customer/Update/:id', protect, customerController.updateCustomer);
router.delete('/customer/:id', protect, authorizeRoles('admin'), customerController.deleteCustomer);

module.exports = router;