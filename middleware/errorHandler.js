const errorHandler = (err, req, res, next) => {

  // Clone error to avoid mutating the original

  let error = { ...err };

  // Preserve useful fields

  error.message = err.message;

  error.statusCode = err.statusCode || 500;

  // Log for debugging (replace with a proper logger in production)

  console.error(err);

  /**

   * Mongoose: Invalid ObjectId

   */

  if (err.name === "CastError") {

    error.statusCode = 400;

    error.message = `Resource not found with id: ${err.value}`;

  }

  /**

   * Mongoose: Duplicate key (e.g., unique email)

   */

  if (err.code === 11000) {

    const field = Object.keys(err.keyValue)[0];

    error.statusCode = 400;

    error.message = `${field} already exists`;

  }

  /**

   * Mongoose: Validation errors

   */

  if (err.name === "ValidationError") {

    const messages = Object.values(err.errors).map((val) => val.message);

    error.statusCode = 400;

    error.message = messages.join(", ");

  }

  /**

   * JWT Errors

   */

  if (err.name === "JsonWebTokenError") {

    error.statusCode = 401;

    error.message = "Invalid token";

  }

  if (err.name === "TokenExpiredError") {

    error.statusCode = 401;

    error.message = "Token expired";

  }

  // Final response

  res.status(error.statusCode).json({

    success: false,

    message: error.message || "Server Error",

  });

};

module.exports = errorHandler;