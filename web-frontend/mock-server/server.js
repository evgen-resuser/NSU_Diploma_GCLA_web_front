const http = require('http');
const router = require('./src/router');

const PORT = 8082; 

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    router(req, res);
})

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
})
