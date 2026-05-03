const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(

  {

    customerId: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Customer",

      required: true,

      index: true,

    },

    accountNumber: {

      type: String,

      required: true,

      index: true,

    },

    /**

     * Transaction type

     */

    type: {

      type: String,

      enum: ["CREDIT", "DEBIT", "TRANSFER_IN", "TRANSFER_OUT"],

      required: true,

      index: true,

    },

    /**

     * Amount involved in the transaction

     */

    amount: {

      type: Number,

      required: true,

      min: [0, "Amount must be greater than 0"],

    },

    /**

     * Unique transaction reference

     */

    reference: {

      type: String,

      unique: true,

      required: true,

      index: true,

    },

    /**

     * Transaction status

     */

    status: {

      type: String,

      enum: ["PENDING", "SUCCESS", "FAILED"],

      default: "SUCCESS",

      index: true,

    },

    /**

     * For transfers

     */

    fromAccount: {

      type: String,

    },

    toAccount: {

      type: String,

    },

    /**

     * Optional narration / description

     */

    narration: {

      type: String,

      trim: true,

      maxlength: [255, "Narration too long"],

    },

    /**

     * Balance after transaction (important for audit)

     */

    balanceAfter: {

      type: Number,

    },

  },

  {

    timestamps: true,

  }

);

/**

 * Ensure account numbers are digits

 */

transactionSchema.path("accountNumber").validate(function (value) {

  return /^\d+$/.test(value);

}, "Account number must contain only digits");

/**

 * Ensure transfer fields are set correctly

 */

transactionSchema.pre("save", function (next) {

  if (

    (this.type === "TRANSFER_IN" || this.type === "TRANSFER_OUT") &&

    (!this.fromAccount || !this.toAccount)

  ) {

    return next(

      new Error("Transfer transactions must include fromAccount and toAccount")

    );

  }

  next();

});

/**

 * Clean output (hide internal fields)

 */

transactionSchema.set("toJSON", {

  transform: function (doc, ret) {

    delete ret.__v;

    return ret;

  },

});

module.exports = mongoose.model("Transaction", transactionSchema);