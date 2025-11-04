const urlModule = require('url');
const {getUploadedFilesList} = require("./storage/storageManager");
const {addClient} = require("./sse/sseManager");
const {uploadFile, uploadPic} = require("./controller/fileUploadController");
const { getLines } = require('./parser/logLinesParser');
const { getPoints } = require('./parser/pointsParser');

module.exports = (req, res) => {

    const {url, method} = req;
    const parsedUrl = urlModule.parse(url, true);
    
    console.log(`got a new ${method} request to ${url}`);

    try {

        if (url === "/upload/pic" && method === "POST") {
            return uploadPic(req, res);
        }

        if (url === "/upload/file" && method === "POST") {
            return uploadFile(req, res);
        }

        if (url === "/recent" && method === "GET") {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({recent: getUploadedFilesList()}));
        }

        if (parsedUrl.pathname === "/file" && method === "GET") {
            const fileId = parsedUrl.query.fileId;
            return addClient(fileId, res);
        }

        if (parsedUrl.pathname === "/parsed/getLines" && method === "GET") {
            const lines = getLines(parsedUrl.query.fileId, +parsedUrl.query.start, +parsedUrl.query.stop, parsedUrl.query.metric);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify(lines));
        } 

        if (parsedUrl.pathname === "/parsed/getPoints" && method === "GET") {
            const points = getPoints(+parsedUrl.query.start, +parsedUrl.query.end, !!parsedUrl.query.abs);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify(points));
        }
 
    } catch (error) {
        console.log("routing error: " + error);
        res.writeHead(500, {"Content-Type": "text/plain"});
        res.end("Something went wrong!");
        return;
    }

    res.writeHead(404, {"Content-Type": "text/plain"});
    res.end("Unknown endpoint!");

}