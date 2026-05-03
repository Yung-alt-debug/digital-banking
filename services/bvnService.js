const axios = require("axios");

const env = require("../config/env");

/**

 * BVN Service Client

 * Handles BVN verification and lookup operations

 */

const bvnClient = axios.create({

  baseURL: env.NIBSS_BASE_URL,

  timeout: 15000,

  headers: {

    "Content-Type": "application/json",

    Authorization: `Bearer ${env.NIBSS_API_KEY}`,

  },

});

/**

 * Handle errors consistently

 */

const handleError = (error) => {

  if (error.response) {

    return {

      success: false,

      message: error.response.data?.message || "BVN service error",

      status: error.response.status,

      data: error.response.data,

    };

  }

  return {

    success: false,

    message: error.message || "Network error",

  };

};

/**

 * Verify BVN details

 * (Name, DOB, phone, etc.)

 */

exports.verifyBVN = async (bvn) => {

  try {

    const response = await bvnClient.post("/bvn/verify", {

      bvn,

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

 * Get full BVN details (KYC data)

 */

exports.getBVNDetails = async (bvn) => {

  try {

    const response = await bvnClient.get(`/bvn/details/${bvn}`);

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};

/**

 * Match BVN with account details (KYC validation step)

 */

exports.matchBVNWithAccount = async ({ bvn, accountNumber, bankCode }) => {

  try {

    const response = await bvnClient.post("/bvn/match", {

      bvn,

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

 * Check BVN status (active, blocked, etc.)

 */

exports.getBVNStatus = async (bvn) => {

  try {

    const response = await bvnClient.get(`/bvn/status/${bvn}`);

    return {

      success: true,

      data: response.data,

    };

  } catch (error) {

    return handleError(error);

  }

};