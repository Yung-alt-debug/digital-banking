const customer = require('../models/customerModel');
const Account = require('../models/accountModel');


exports.createCustomer = async (req, res) => {

  try {

    const { firstName, lastName, email, phone } = req.body;

    // Validate required fields

    if (!firstName || !lastName || !email || !phone) {

      return res.status(400).json({

        success: false,

        message: 'All fields are required',

      });

    }

    // Check if customer already exists

    const existingCustomer = await Customer.findOne({ email });

    if (existingCustomer) {

      return res.status(400).json({message: 'Customer with this email already exists' });

    }

    // Create customer

    const customer = await Customer.create({

      firstName,

      lastName,

      email,

      phone,

    });

    res.status(201).json({message: 'Customer created successfully', data: customer });

  } catch (error) {

    res.status(500).json({message: 'Server error', error: error.message });

  }

};

// * @desc    Get all customers

exports.getAllCustomers = async (req, res) => {

  try {

    const customers = await Customer.find();

    res.status(200).json({message: 'Customers retrieved successfully', data: customers });

  } catch (error) {

    res.status(500).json({message: 'Server error', error: error.message });

  }

};

/**

 * @desc    Get single customer by ID

 * @route   GET /api/customers/:id

 * @access  Public

 */

exports.getCustomerById = async (req, res) => {

  try {

    const customer = await Customer.findById(req.params.id);

    if (!customer) {

      return res.status(404).json({message: 'Customer not found' });

    }

    res.status(200).json({message: 'Customer retrieved successfully', data: customer });

  } catch (error) {

    res.status(500).json({message: 'Invalid ID or server error', error: error.message });

  }

};

/**

 * @desc    Update customer

 * @route   PUT /api/customers/:id

 * @access  Public

 */

exports.updateCustomer = async (req, res) => {

  try {

    const customer = await Customer.findByIdAndUpdate(

      req.params.id,

      req.body,

      {

        new: true,

        runValidators: true,

      }

    );

    if (!customer) {

      return res.status(404).json({message: 'Customer not found' });

    }

    res.status(200).json({message: 'Customer updated successfully', data: customer });

  } catch (error) {

    res.status(500).json({message: 'update failed', error: error.message });

  }

};

// * @desc    Delete customer

exports.deleteCustomer = async (req, res) => {

  try {

    const customer = await Customer.findById(req.params.id);

    if (!customer) {

      return res.status(404).json({message: 'Customer not found' });

    }
     // Optional: delete associated account

    await Account.findOneAndDelete({ customer: customer._id });

    await customer.deleteOne();

    res.status(200).json({message: 'Customer deleted successfully' });

  } catch (error) {

    res.status(500).json({message: 'delete failed', error: error.message });

  }

};