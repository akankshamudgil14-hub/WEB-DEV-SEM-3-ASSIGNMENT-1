const fs = require("fs");

const fileName = "test.txt";

const command = process.argv[2];
const content = process.argv.slice(3).join(" ");

switch (command) {

    // CREATE
    case "create":
        if (!content) {
            console.log("Please provide content.");
            break;
        }

        fs.writeFileSync(fileName, content);
        console.log("File created successfully.");
        break;


    // READ
    case "read":
        if (!fs.existsSync(fileName)) {
            console.log("File does not exist.");
            break;
        }

        const data = fs.readFileSync(fileName, "utf8");

        console.log("File Content:");
        console.log(data);
        break;


    // UPDATE
    case "update":
        if (!fs.existsSync(fileName)) {
            console.log("File does not exist.");
            break;
        }

        if (!content) {
            console.log("Please provide content to update.");
            break;
        }

        fs.appendFileSync(fileName, `\n${content}`);

        console.log("File updated successfully.");
        break;


    // DELETE
    case "delete":
        if (!fs.existsSync(fileName)) {
            console.log("File does not exist.");
            break;
        }

        fs.unlinkSync(fileName);

        console.log("File deleted successfully.");
        break;


    // INVALID COMMAND
    default:
        console.log("File Manager");
        console.log("----------------");
        console.log('node fileManager.js create "Hello"');
        console.log("node fileManager.js read");
        console.log('node fileManager.js update "New Content"');
        console.log("node fileManager.js delete");
}