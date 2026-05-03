const Account = require("../models/accountModel");

const Customer = require('../models/customerModel');

const generateAccountNumber = require("../utils/generateAccountNumber");

//  Create account for a customer

exports.createAccount = async (req, res) => {

  try {

    const { customerId } = req.body;

    if (!customerId) {

      return res.status(400).json({

        success: false,

        message: "Customer ID is required",

      });

    }

    // Check if customer exists

    const customer = await Customer.findById(customerId);

    if (!customer) {

      return res.status(404).json({

        success: false,

        message: "Customer not found",

      });

    }

    // Ensure one account per customer

    const existingAccount = await Account.findOne({ customerId });

    if (existingAccount) {

      return res.status(400).json({

        success: false,

        message: "Customer already has an account",

      });

    }

    // Generate account number

    const accountNumber = generateAccountNumber();

    // Create account with ₦15,000 prefund

    const account = await Account.create({

      customerId,

      accountNumber,

      balance: 15000,

    });

    res.status(201).json({

      success: true,

      message: "Account created successfully",

      data: account,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Get all accounts

exports.getAllAccounts = async (req, res) => {

  try {

    const accounts = await Account.find().populate("customerId", "fullName email");

    res.status(200).json({

      success: true,

      count: accounts.length,

      data: accounts,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Get account by ID

exports.getAccountById = async (req, res) => {

  try {

    const account = await Account.findById(req.params.id).populate(

      "customerId",

      "fullName email"

    );

    if (!account) {

      return res.status(404).json({

        success: false,

        message: "Account not found",

      });

    }

    res.status(200).json({

      success: true,

      data: account,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Get account by customer ID

exports.getAccountByCustomerId = async (req, res) => {

  try {

    const account = await Account.findOne({

      customerId: req.params.customerId,

    }).populate("customerId", "fullName email");

    if (!account) {

      return res.status(404).json({

        success: false,

        message: "Account not found for this customer",

      });

    }

    res.status(200).json({

      success: true,

      data: account,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Credit account
exports.creditAccount = async (req, res) => {

  try {

    const { accountNumber, amount } = req.body;

    if (!accountNumber || !amount || amount <= 0) {

      return res.status(400).json({

        success: false,

        message: "Valid account number and amount are required",

      });

    }

    const account = await Account.findOne({ accountNumber });

    if (!account) {

      return res.status(404).json({

        success: false,

        message: "Account not found",

      });

    }

    account.balance += amount;

    await account.save();

    res.status(200).json({

      success: true,

      message: "Account credited successfully",

      data: account,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Debit account
exports.debitAccount = async (req, res) => {

  try {

    const { accountNumber, amount } = req.body;

    if (!accountNumber || !amount || amount <= 0) {

      return res.status(400).json({

        success: false,

        message: "Valid account number and amount are required",

      });

    }

    const account = await Account.findOne({ accountNumber });

    if (!account) {

      return res.status(404).json({

        success: false,

        message: "Account not found",

      });

    }

    if (account.balance < amount) {

      return res.status(400).json({

        success: false,

        message: "Insufficient balance",

      });

    }

    account.balance -= amount;

    await account.save();

    res.status(200).json({

      success: true,

      message: "Debit successful",

      data: account,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};