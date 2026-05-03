const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');


// * ACCOUNT ROUTES
router.post('/account', accountController.createAccount);
router.get('/account', authorizeRoles('admin'), accountController.getAllAccounts);
router.get('/account/customer/:customerId', accountController.getAccountByCustomerId);
router.get('/account/:id', accountController.getAccountById);
router.post('/fund/:id', accountController.creditAccount);
router.post('/withdraw/:id', accountController.debitAccount);

module.exports = router;
