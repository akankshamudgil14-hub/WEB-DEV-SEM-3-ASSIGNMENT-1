function log(message) {
    console.log(`[LOG] ${message}`);
}

function error(message) {
    console.error(`[ERROR] ${message}`);
}

function success(message) {
    console.log(`[SUCCESS] ${message}`);
}

module.exports = {
    log,
    error,
    success
};