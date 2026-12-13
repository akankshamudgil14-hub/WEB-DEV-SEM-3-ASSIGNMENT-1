const crypto = require("crypto");

function rollDice() {
    return crypto.randomInt(1, 7);
}

const result = rollDice();

console.log(`Dice Roll Result: ${result}`);