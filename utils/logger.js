const fs = require("fs");

const path = require("path");

// Create logs directory if it doesn't exist

const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {

  fs.mkdirSync(logDir);

}

// Log file paths

const errorLogFile = path.join(logDir, "error.log");

const infoLogFile = path.join(logDir, "info.log");

/**

 * Format log message

 */

const formatMessage = (level, message, meta = {}) => {

  return `[${new Date().toISOString()}] [${level}] ${message} ${JSON.stringify(

    meta

  )}\n`;

};

/**

 * Log info messages (general system logs)

 */

exports.info = (message, meta = {}) => {

  const log = formatMessage("INFO", message, meta);

  console.log(log.trim());

  fs.appendFileSync(infoLogFile, log);

};

/**

 * Log error messages (critical for fintech debugging)

 */

exports.error = (message, meta = {}) => {

  const log = formatMessage("ERROR", message, meta);

  console.error(log.trim());

  fs.appendFileSync(errorLogFile, log);

};

/**

 * Log warning messages

 */

exports.warn = (message, meta = {}) => {

  const log = formatMessage("WARN", message, meta);

  console.warn(log.trim());

  fs.appendFileSync(infoLogFile, log);

};


 // Log transactions (very important for fintech auditing)


exports.transaction = (data = {}) => {

  const log = formatMessage("TRANSACTION", "Transaction event", data);

  fs.appendFileSync(infoLogFile, log);

};


 // Log authentication events (login, logout, failed attempts)

exports.auth = (event, data = {}) => {

  const log = formatMessage("AUTH", event, data);

  fs.appendFileSync(infoLogFile, log);

};