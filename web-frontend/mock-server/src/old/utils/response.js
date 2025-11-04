exports.sendMessage = (res, statusCode, message) => {
    res.writeHead(statusCode, {'Content-Type': 'text/plain'});
    res.end(message);
}