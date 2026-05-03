const mongoose = require("mongoose");

const Account = require("../models/Account");

const Transaction = require("../models/Transaction");

const nibssService = require("./nibssService");

const { generateReference } = require("../utils/helpers");

/**

 * CREDIT WALLET

 */

exports.creditAccount = async ({ accountNumber, amount, narration = "Credit" }) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const account = await Account.findOne({ accountNumber }).session(session);

    if (!account) {

      await session.abortTransaction();

      return { success: false, message: "Account not found" };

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

          reference: generateReference("CR"),

          status: "SUCCESS",

          narration,

          balanceAfter: account.balance,

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    return {

      success: true,

      message: "Account credited successfully",

      data: transaction[0],

    };

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    return {

      success: false,

      message: error.message || "Credit failed",

    };

  }

};

/**

 * DEBIT WALLET

 */

exports.debitAccount = async ({ accountNumber, amount, narration = "Debit" }) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const account = await Account.findOne({ accountNumber }).session(session);

    if (!account) {

      await session.abortTransaction();

      return { success: false, message: "Account not found" };

    }

    if (account.balance < amount) {

      await session.abortTransaction();

      return { success: false, message: "Insufficient balance" };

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

          reference: generateReference("DB"),

          status: "SUCCESS",

          narration,

          balanceAfter: account.balance,

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    return {

      success: true,

      message: "Account debited successfully",

      data: transaction[0],

    };

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    return {

      success: false,

      message: error.message || "Debit failed",

    };

  }

};

/**

 * TRANSFER BETWEEN ACCOUNTS (INTERNAL WALLET TRANSFER)

 */

exports.transfer = async ({ fromAccount, toAccount, amount }) => {

  const session = await mongoose.startSession();

  session.startTransaction();

  try {

    const sender = await Account.findOne({ accountNumber: fromAccount }).session(session);

    const receiver = await Account.findOne({ accountNumber: toAccount }).session(session);

    if (!sender || !receiver) {

      await session.abortTransaction();

      return { success: false, message: "Invalid account details" };

    }

    if (sender.balance < amount) {

      await session.abortTransaction();

      return { success: false, message: "Insufficient balance" };

    }

    sender.balance -= amount;

    receiver.balance += amount;

    await sender.save({ session });

    await receiver.save({ session });

    const reference = generateReference("TRF");

    await Transaction.create(

      [

        {

          customerId: sender.customerId,

          accountNumber: fromAccount,

          type: "TRANSFER_OUT",

          amount,

          reference,

          status: "SUCCESS",

          balanceAfter: sender.balance,

          narration: "Transfer to wallet",

          fromAccount,

          toAccount,

        },

        {

          customerId: receiver.customerId,

          accountNumber: toAccount,

          type: "TRANSFER_IN",

          amount,

          reference,

          status: "SUCCESS",

          balanceAfter: receiver.balance,

          narration: "Transfer received",

          fromAccount,

          toAccount,

        },

      ],

      { session }

    );

    await session.commitTransaction();

    session.endSession();

    return {

      success: true,

      message: "Transfer successful",

      reference,

    };

  } catch (error) {

    await session.abortTransaction();

    session.endSession();

    return {

      success: false,

      message: error.message || "Transfer failed",

    };

  }

};

/**

 * EXTERNAL BANK TRANSFER (NIBSS INTEGRATION)

 */

exports.bankTransfer = async ({ fromAccount, toAccount, bankCode, amount }) => {

  try {

    const reference = generateReference("NIP");

    const nibssResponse = await nibssService.initiateTransfer({

      sourceAccount: fromAccount,

      destinationAccount: toAccount,

      bankCode,

      amount,

      narration: "External bank transfer",

      reference,

    });

    if (!nibssResponse.success) {

      return nibssResponse;

    }

    return {

      success: true,

      message: "Bank transfer initiated",

      reference,

      data: nibssResponse.data,

    };

  } catch (error) {

    return {

      success: false,

      message: error.message || "Bank transfer failed",

    };

  }

};