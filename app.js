const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

logger.log("Smart Utility Toolkit started.");

const number = Number(process.argv[2]);

if (isNaN(number)) {
    logger.error("Please provide a valid number.");
    console.log("Usage: node app.js 10");
    process.exit(1);
}

if (isEven(number)) {
    logger.success(`${number} is an even number.`);
} else {
    logger.success(`${number} is an odd number.`);
}

logger.log("Program execution completed.");