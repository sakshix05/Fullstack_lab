const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 3000;

const visitorsFile = path.join(__dirname, "visitors.log");
const backupFile = path.join(__dirname, "backup.log");

const server = http.createServer((req, res) => {
   
    if (req.method === "GET" && req.url === "/updateUser") {
        const logEntry = `Visitor at ${new Date().toISOString()}\n`;

        fs.appendFile(visitorsFile, logEntry, (err) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error updating visitors log");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Visitor entry added successfully");
        });
    }

    
    else if (req.method === "POST" && req.url === "/backup") {
        fs.readFile(visitorsFile, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error reading visitors log");
            }

            fs.writeFile(backupFile, data, (err) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    return res.end("Error creating backup");
                }

                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Backup created successfully");
            });
        });
    }

 
    else if (req.method === "GET" && req.url === "/clearlog") {
        fs.writeFile(visitorsFile, "", (err) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error clearing visitors log");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Visitors log cleared successfully");
        });
    }

    else if (req.method === "GET" && req.url === "/serverinfo") {
        const info = {
            hostname: os.hostname(),
            platform: os.platform(),
            architecture: os.arch(),
            cpuCount: os.cpus().length,
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime()
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(info, null, 2));
    }

    
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Route not found");
    }
});

server.listen(PORT, () => {
    console.log('Server running at 3000');
});