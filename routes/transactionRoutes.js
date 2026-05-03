const express = require("express");

const router = express.Router();

const transactionController = require("../controllers/transactionController");

const { protect, authorizeRoles } = require('../middleware/auth');



 //* TRANSACTION ROUTES
router.get('/transactions', authorizeRoles("admin"), protect, transactionController.getAllTransactions);
router.get('/transactions/account/:accountNumber', protect, transactionController.getTransactionsByAccount);
router.post('/transactions/:credit', protect, transactionController.credit);
router.post('/transactions/:debit', protect, transactionController.debit);
router.post('/transactions/:transfer', protect, transactionController.transfer);

module.exports = router;