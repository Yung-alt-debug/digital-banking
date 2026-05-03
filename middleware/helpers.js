/**

 * Wrap async route handlers to avoid repetitive try/catch

 */

exports.asyncHandler = (fn) => (req, res, next) => {

  Promise.resolve(fn(req, res, next)).catch(next);

};

/**

 * Standard API success response

 */

exports.sendResponse = (res, statusCode = 200, message = "Success", data = null) => {

  return res.status(statusCode).json({

    success: true,

    message,

    data,

  });

};

/**

 * Standard API error response

 */

exports.sendError = (res, statusCode = 500, message = "Server Error") => {

  return res.status(statusCode).json({

    success: false,

    message,

  });

};

/**

 * Generate unique transaction reference

 */

exports.generateReference = (prefix = "TXN") => {

  const timestamp = Date.now();

  const random = Math.floor(Math.random() * 1000000);

  return `${prefix}-${timestamp}-${random}`;

};

/**

 * Validate email format

 */

exports.isValidEmail = (email) => {

  const regex = /^\S+@\S+\.\S+$/;

  return regex.test(email);

};

/**

 * Validate Nigerian phone number (basic)

 */

exports.isValidPhone = (phone) => {

  const regex = /^(070|080|081|090|091)\d{8}$/;

  return regex.test(phone);

};

/**

 * Ensure amount is valid

 */

exports.isValidAmount = (amount) => {

  return typeof amount === "number" && amount > 0;

};

/**

 * Format amount to 2 decimal places

 */

exports.formatCurrency = (amount) => {

  return Number(amount).toFixed(2);

};

/**

 * Convert amount safely to number

 */

exports.toNumber = (value) => {

  const num = Number(value);

  return isNaN(num) ? 0 : num;

};

/**

 * Mask account number (for security)

 * Example: 1234567890 -> 123****890

 */

exports.maskAccountNumber = (accountNumber) => {

  if (!accountNumber || accountNumber.length < 6) return accountNumber;

  const start = accountNumber.slice(0, 3);

  const end = accountNumber.slice(-3);

  return `${start}****${end}`;

};