const Account = require("../models/accountModel");

/**

 * Generate a 10-digit Nigerian-style account number

 * Ensures uniqueness by checking DB

 */

const generateAccountNumber = async () => {

  let accountNumber;

  let isUnique = false;

  while (!isUnique) {

    // Generate 10-digit number starting with safe prefix (e.g. 01, 02, 03...)

    const prefix = Math.floor(Math.random() * 90 + 10); // 10–99

    const randomPart = Math.floor(10000000 + Math.random() * 90000000);

    accountNumber = `${prefix}${randomPart}`; // 10 digits total

    // Check if account already exists

    const existingAccount = await Account.findOne({ accountNumber });

    if (!existingAccount) {

      isUnique = true;

    }

  }

  return accountNumber;

};

module.exports = generateAccountNumber;