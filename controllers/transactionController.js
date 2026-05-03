const mongoose = require("mongoose");

const Account = require('../models/accountModel');

const Transaction = require('../models/transactionModel');

// @desc    Get all transactions
exports.getAllTransactions = async (req, res) => {

  try {

    const transactions = await Transaction.find()

      .sort({ createdAt: -1 })

      .populate("customerId", "fullName email");

    res.status(200).json({

      success: true,

      count: transactions.length,

      data: transactions,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Get transactions by account number
exports.getTransactionsByAccount = async (req, res) => {

  try {

    const transactions = await Transaction.find({

      accountNumber: req.params.accountNumber,

    }).sort({ createdAt: -1 });

    res.status(200).json({

      success: true,

      count: transactions.length,

      data: transactions,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Credit account (with transaction log)
exports.credit = async (req, res) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const { accountNumber, amount } = req.body;

    if (!accountNumber || !amount || amount <= 0) {

      await session.abortTransaction();

      return res.status(400).json({

        success: false,

        message: "Valid account number and amount required",

      });

    }

    const account = await Account.findOne({ accountNumber }).session(session);

    if (!account) {

      await session.abortTransaction();

      return res.status(404).json({

        success: false,

        message: "Account not found",

      });

    }

    account.balance += amount;

    await account.save({ session });

    const transaction = await Transaction.create(

      [

        {

          customerId: account.customerId,

          accountNumber,

          type: "CREDIT",

          amount,

          status: "SUCCESS",

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    res.status(200).json({

      success: true,

      message: "Account credited successfully",

      data: transaction[0],

    });

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Debit account (with transaction log)
exports.debit = async (req, res) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const { accountNumber, amount } = req.body;

    if (!accountNumber || !amount || amount <= 0) {

      await session.abortTransaction();

      return res.status(400).json({

        success: false,

        message: "Valid account number and amount required",

      });

    }

    const account = await Account.findOne({ accountNumber }).session(session);

    if (!account) {

      await session.abortTransaction();

      return res.status(404).json({

        success: false,

        message: "Account not found",

      });

    }

    if (account.balance < amount) {

      await session.abortTransaction();

      return res.status(400).json({

        success: false,

        message: "Insufficient balance",

      });

    }

    account.balance -= amount;

    await account.save({ session });

    const transaction = await Transaction.create(

      [

        {

          customerId: account.customerId,

          accountNumber,

          type: "DEBIT",

          amount,

          status: "SUCCESS",

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    res.status(200).json({

      success: true,

      message: "Debit successful",

      data: transaction[0],

    });

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Transfer between accounts
exports.transfer = async (req, res) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const { fromAccount, toAccount, amount } = req.body;

    if (!fromAccount || !toAccount || !amount || amount <= 0) {

      await session.abortTransaction();

      return res.status(400).json({

        success: false,

        message: "All fields are required and amount must be valid",

      });

    }

    const sender = await Account.findOne({ accountNumber: fromAccount }).session(session);

    const receiver = await Account.findOne({ accountNumber: toAccount }).session(session);

    if (!sender || !receiver) {

      await session.abortTransaction();

      return res.status(404).json({

        success: false,

        message: "One or both accounts not found",

      });

    }

    if (sender.balance < amount) {

      await session.abortTransaction();

      return res.status(400).json({

        success: false,

        message: "Insufficient balance",

      });

    }

    // Perform transfer

    sender.balance -= amount;

    receiver.balance += amount;

    await sender.save({ session });

    await receiver.save({ session });

    // Log transactions (debit + credit)

    await Transaction.create(

      [

        {

          customerId: sender.customerId,

          accountNumber: fromAccount,

          type: "TRANSFER_OUT",

          amount,

          status: "SUCCESS",

        },

        {

          customerId: receiver.customerId,

          accountNumber: toAccount,

          type: "TRANSFER_IN",

          amount,

          status: "SUCCESS",

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    res.status(200).json({

      success: true,

      message: "Transfer successful",

    });

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};