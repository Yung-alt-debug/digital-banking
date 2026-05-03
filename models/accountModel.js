const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(

  {

    customerId: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Customer",

      required: true,

    },

    accountNumber: {

      type: String,

      required: true,

      unique: true,

      index: true,

    },

    accountType: {

      type: String,

      enum: ["savings", "current"],

      default: "savings",

    },

    balance: {

      type: Number,

      default:15000, // ✅ Pre-fund new accounts with ₦15,000

      min: 0,

    },

    currency: {

      type: String,

      default: "NGN",

    },

    status: {

      type: String,

      enum: ["active", "frozen", "closed"],

      default: "active",

    },

    bankName: {

      type: String,

      default: "SmartPay Bank",

    },

  },

  {

    timestamps: true,

  }

);

// ✅ Prevent duplicate account numbers (extra safety)

// accountSchema.index({ accountNumber: 1 }, { unique: true });

// ✅ Static method to generate account number

accountSchema.statics.generateAccountNumber = function () {

  return Math.floor(1000000000 + Math.random() * 9000000000).toString();

};

// ✅ Method to credit account

accountSchema.methods.credit = function (amount) {

  this.balance += amount;

  return this.save();

};

// ✅ Method to debit account

accountSchema.methods.debit = function (amount) {

  if (this.balance < amount) {

    throw new Error('Insufficient funds');

  }

  this.balance -= amount;

  return this.save();

};

module.exports = mongoose.model('Account', accountSchema);