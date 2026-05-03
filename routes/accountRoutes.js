const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');


// * ACCOUNT ROUTES
router.post('/account', protect, accountController.createAccount);
router.get('/account', authorizeRoles('admin'), accountController.getAllAccounts);
router.get('/account/customer/:customerId', protect, accountController.getAccountByCustomerId);
router.get('/account/:id', protect, accountController.getAccountById);
router.post('/fund/:id', protect, accountController.fundAccount);
router.post('/withdraw/:id', protect, accountController.withdrawFromAccount);
router.delete('/account/:id', protect, accountController.deleteAccount);

module.exports = router;
