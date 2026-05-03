const dotenv = require("dotenv");

dotenv.config();

/**

 * Required environment variables for fintech system

 */

const requiredEnvVars = [

  "PORT",

  "MONGO_URI",

  "JWT_SECRET",

];

/**

 * Validate required env variables

 */

requiredEnvVars.forEach((key) => {

  if (!process.env[key]) {

    throw new Error(`Missing required environment variable: ${key}`);

  }

});

const env = {

  PORT: process.env.PORT || 5000,

  MONGO_URI: process.env.MONGO_URI,

  JWT_SECRET: process.env.JWT_SECRET,

  NODE_ENV: process.env.NODE_ENV || "development",

  // Optional fintech integrations

  NIBSS_BASE_URL: process.env.NIBSS_BASE_URL || "",

  NIBSS_API_KEY: process.env.NIBSS_API_KEY || "",

  // Security settings

  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

};

module.exports = env;