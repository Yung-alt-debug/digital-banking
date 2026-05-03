const jwt = require("jsonwebtoken");

const Customer = require('../models/customerModel');

// @desc    Protect routes (Authentication)

exports.protect = async (req, res, next) => {

  try {

    let token;

    // Check Authorization header

    if (

      req.headers.authorization &&

      req.headers.authorization.startsWith("Bearer ")

    ) {

      token = req.headers.authorization.split(" ")[1];

    }

    // No token

    if (!token) {

      return res.status(401).json({

        success: false,

        message: "Not authorized, no token provided",

      });

    }

    // Verify token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user (exclude password)

    const user = await Customer.findById(decoded.id).select("-password");

    if (!user) {

      return res.status(401).json({

        success: false,

        message: "User no longer exists",

      });

    }

    // Attach user to request

    req.user = user;

    next();

  } catch (error) {

    return res.status(401).json({

      success: false,

      message: "Not authorized, token failed",

    });

  }

};

// @desc    Authorize roles (Role-Based Access Control)

// @access  Private

exports.authorizeRoles = (...roles) => {

  return (req, res, next) => {

    if (!req.user) {

      return res.status(401).json({

        success: false,

        message: "Not authorized",

      });

    }

    if (!roles.includes(req.user.role)) {

      return res.status(403).json({

        success: false,

        message: `Access denied: role '${req.user.role}' not allowed`,

      });

    }

    next();

  };

};

const protect = (req, res, next) => {
  // your auth logic
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Role (${req.user.role}) not allowed`
      });
    }
    next();
  };
};

module.exports = {
  protect,
  authorizeRoles
};
// exports.authorizeRoles = authorizeRoles;