const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

const env = require("./src/config/env");

const errorHandler = require("./src/middleware/errorHandler");

dotenv.config();

const app = express();

/**

 * MIDDLEWARES

 */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

/**

 * ROUTES

 */

app.use("/api/auth", require("./src/routes/authRoutes"));

app.use("/api/customers", require("./src/routes/customerRoutes"));

app.use("/api/accounts", require("./src/routes/accountRoutes"));

app.use("/api/transactions", require("./src/routes/transactionRoutes"));

/**

 * HEALTH CHECK ROUTE

 */

app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message: "Fintech API is running 🚀",

  });

});

/**

 * ERROR HANDLER (must be last)

 */

app.use(errorHandler);

/**

 * DATABASE CONNECTION

 */

const connectDB = async () => {

  try {

    await mongoose.connect(env.MONGO_URI);

    console.log("MongoDB connected successfully 🟢");

  } catch (error) {

    console.error("MongoDB connection failed 🔴", error.message);

    process.exit(1);

  }

};

/**

 * START SERVER

 */

const startServer = async () => {

  await connectDB();

  const PORT = env.PORT || 5000;

  app.listen(PORT, () => {

    console.log(`Server running on port ${PORT} 🚀`);

  });

};

startServer();