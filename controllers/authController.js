const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const Customer = require('../models/customerModel');

// Generate JWT Token

const generateToken = (id) => {

  return jwt.sign({ id }, process.env.JWT_SECRET, {

    expiresIn: "7d",

  });

};

// @desc    Register a new user

// @route   POST /api/auth/register

// @access  Public

exports.register = async (req, res) => {

  try {

    const { fullName, email, password, phone } = req.body;

    // Validate input

    if (!fullName || !email || !password) {

      return res.status(400).json({

        success: false,

        message: "Please provide all required fields",

      });

    }

    // Check if user exists

    const existingUser = await Customer.findOne({ email });

    if (existingUser) {

      return res.status(400).json({

        success: false,

        message: "User already exists",

      });

    }

    // Hash password

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user

    const user = await Customer.create({

      fullName,

      email,

      phone,

      password: hashedPassword,

    });

    // Generate token

    const token = generateToken(user._id);

    res.status(201).json({

      success: true,

      message: "User registered successfully",

      data: {

        id: user._id,

        fullName: user.fullName,

        email: user.email,

        token,

      },

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Login user

// @route   POST /api/auth/login

// @access  Public

exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Validate input

    if (!email || !password) {

      return res.status(400).json({

        success: false,

        message: "Email and password are required",

      });

    }

    // Find user

    const user = await Customer.findOne({ email });

    if (!user) {

      return res.status(401).json({

        success: false,

        message: "Invalid credentials",

      });

    }

    // Compare password

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {

      return res.status(401).json({

        success: false,

        message: "Invalid credentials",

      });

    }

    // Generate token

    const token = generateToken(user._id);

    res.status(200).json({

      success: true,

      message: "Login successful",

      data: {

        id: user._id,

        fullName: user.fullName,

        email: user.email,

        token,

      },

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};

// @desc    Get current logged-in user

// @route   GET /api/auth/me

// @access  Private

exports.getMe = async (req, res) => {

  try {

    const user = await Customer.findById(req.user.id).select("-password");

    res.status(200).json({

      success: true,

      data: user,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message || "Server error",

    });

  }

};