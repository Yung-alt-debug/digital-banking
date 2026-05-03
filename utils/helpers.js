/**

 * Generate unique reference ID for transactions

 * Example: TXN-171234567890-482910

 */

exports.generateReference = (prefix = "TXN") => {

  const timestamp = Date.now();

  const random = Math.floor(100000 + Math.random() * 900000);

  return `${prefix}-${timestamp}-${random}`;

};

/**

 * Format API success response

 */

exports.successResponse = (res, message = "Success", data = null, statusCode = 200) => {

  return res.status(statusCode).json({

    success: true,

    message,

    data,

  });

};

/**

 * Format API error response

 */

exports.errorResponse = (res, message = "Server Error", statusCode = 500, data = null) => {

  return res.status(statusCode).json({

    success: false,

    message,

    data,

  });

};

/**

 * Async wrapper to eliminate repetitive try/catch

 */

exports.asyncHandler = (fn) => (req, res, next) => {

  Promise.resolve(fn(req, res, next)).catch(next);

};

/**

 * Validate email format

 */

exports.isValidEmail = (email) => {

  const regex = /^\S+@\S+\.\S+$/;

  return regex.test(email);

};

/**

 * Validate Nigerian phone number format

 */

exports.isValidPhone = (phone) => {

  const regex = /^(070|080|081|090|091)\d{8}$/;

  return regex.test(phone);

};

/**

 * Validate amount (must be positive number)

 */

exports.isValidAmount = (amount) => {

  return typeof amount === "number" && amount > 0;

};

/**

 * Format currency to 2 decimal places

 */

exports.formatAmount = (amount) => {

  return Number(amount).toFixed(2);

};

/**

 * Mask sensitive account numbers

 * Example: 1234567890 → 123****890

 */

exports.maskAccountNumber = (accountNumber) => {

  if (!accountNumber || accountNumber.length < 6) return accountNumber;

  const start = accountNumber.slice(0, 3);

  const end = accountNumber.slice(-3);

  return `${start}****${end}`;

};

/**

 * Generate random OTP (for future 2FA / verification)

 */

exports.generateOTP = (length = 6) => {

  let otp = "";

  for (let i = 0; i < length; i++) {

    otp += Math.floor(Math.random() * 10);

  }

  return otp;

};