const express = require("express");

const router = express.Router();

const transactionController = require("../controllers/transactionController");

const { protect, authorizeRoles } = require('../middleware/authMiddleware');



 //* TRANSACTION ROUTES
router.get('/transactions', authorizeRoles("admin"), transactionController.getAllTransactions);
router.get('/transactions/account/:accountNumber', transactionController.getTransactionsByAccount);
router.post('/transactions/:credit', transactionController.credit);
router.post('/transactions/:debit', transactionController.debit);
router.post('/transactions/:transfer', transactionController.transfer);

module.exports = router;