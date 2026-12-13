const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/plain");

    if (req.url === "/" && req.method === "GET") {
        res.statusCode = 200;
        res.end("Welcome to Smart Utility Toolkit!");
    }

    else if (req.url === "/about" && req.method === "GET") {
        res.statusCode = 200;
        res.end("Smart Utility Toolkit - Node.js Core Modules Project");
    }

    else if (req.url === "/hello" && req.method === "GET") {
        res.statusCode = 200;
        res.end("Hello! Welcome to the HTTP server.");
    }

    else if (req.url === "/status" && req.method === "GET") {
        res.statusCode = 200;
        res.end("Server is running successfully.");
    }

    else {
        res.statusCode = 404;
        res.end("404 - Route Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
