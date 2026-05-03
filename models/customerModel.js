const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bcrypt = require('bcryptjs');

const customerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  middleName: {
    type: String,
    trim: true,
    default: '',
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: false, // Optional if using social auth
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  kyc: {
    kycType: {
      type: String,
      enum: ['bvn', 'nin', null],
      default: null,
    },
    kycId: {
      type: String,
      default: null,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    phoenixReference: {
      type: String,
      default: null,
    },
  },
  dateOfBirth: {
    type: Date,
    default: null,
  },
  address: {
    type: String,
    default: '',
  },
  onboardingStatus: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'failed'],
    default: 'pending',
  },
  accountStatus: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'closed'],
    default: 'inactive',
  },
}, {
  timestamps: true,
});

// Index for faster queries
// customerSchema.index({ email: 1 });
// customerSchema.index({ phoneNumber: 1 });

module.exports = mongoose.models.Customer || mongoose.model('Customer', customerSchema);