const args = process.argv.slice(2);

const operation = args[0];
const num1 = Number(args[1]);
const num2 = Number(args[2]);

if (!operation || args.length < 3) {
    console.log("Usage:");
    console.log("node calculator.js add 10 5");
    console.log("node calculator.js subtract 10 5");
    process.exit(1);
}

if (isNaN(num1) || isNaN(num2)) {
    console.log("Error: Please enter valid numbers.");
    process.exit(1);
}

switch (operation.toLowerCase()) {
    case "add":
        console.log(`Result: ${num1 + num2}`);
        break;
 
    case "subtract":
        console.log(`Result: ${num1 - num2}`);
        break;

    default:
        console.log("Invalid operation.");
        console.log("Use 'add' or 'subtract'.");
}