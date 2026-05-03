const axios = require("axios");

const env = require("../config/env");

/**

 * Create axios instance for NIBSS API

 */

const nibssClient = axios.create({

  baseURL: 'https://nibssbyphoenix.onrender.com',

  timeout: 15000,

  headers: {

    "Content-Type": "application/json",

    Authorization: `Bearer ${env.NIBSS_API_KEY}`,

  },

});

/**

 * Handle API errors consistently

 */

const handleError = (error) => {

  if (error.response) {

    return {

      success: false,

      message: error.response.data?.message || "NIBSS API error",

      status: error.response.status,

      data: error.response.data,

    };

  }

  return {

    success: false,

    message: error.message || "Network error",

  };

};



// * Verify bank account details

 // (Name + account number validation)

exports.verifyAccount = async (accountNumber, bankCode) => {

  try {

    const response = await nibssClient.post("/account/verify", {

      accountNumber,

      bankCode,

    });

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};


 //* Name inquiry (used before transfer)


exports.nameEnquiry = async (accountNumber, bankCode) => {

  try {

    const response = await nibssClient.post("/name-enquiry", {

      accountNumber,

      bankCode,

    });

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};

/**

 * Initiate transfer via NIP (instant payment rail)

 */

exports.initiateTransfer = async (payload) => {

  /**

   * Expected payload:

   * {

   *   sourceAccount,

   *   destinationAccount,

   *   bankCode,

   *   amount,

   *   narration,

   *   reference

   * }

   */

  try {

    const response = await nibssClient.post("/transfer", payload);

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};

/**

 * Get transaction status

 */

exports.getTransactionStatus = async (reference) => {

  try {

    const response = await nibssClient.get(`/transaction/status/${reference}`);

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};