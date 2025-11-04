const {getFile} = require("../storage/storageManager");

const clients = new Map();

function wrapFileData(file) {
    if (!file) return {
        type: null,
        status: "error",
        error: "No such file!"
    }

    return {
        type: file.type,
        status: file.status,
        metrics: file.metrics,
        error: file.error,
    }
}

function addClient(fileId, res) {

    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
    });

    if (!fileId) {
        res.write(`event: error\ndata: ${JSON.stringify({ status: "error", error: "No fileId provided" })}\n\n`);
        return res.end();
    }

    const file = getFile(fileId);

    if (!file) {
        res.write(`event: error\ndata: ${JSON.stringify({ status: "error", error: "No file with such FileId was found!" })}\n\n`);
        return res.end();
    }

    res.write(`data: ${JSON.stringify(wrapFileData(file))}\n\n`);

    if (!clients.has(fileId)) {
        clients.set(fileId, new Set());
    }
    clients.get(fileId).add(res);

    res.on('close', () => {
        const set = clients.get(fileId);
        if (set) {
            set.delete(res);
            if (set.size === 0) {
                clients.delete(fileId);
            }
        }
    });
}


function sendToClients(fileId, data) {
    const clientSet = clients.get(fileId);
    if (!clientSet) return;

    const json = JSON.stringify(data);
    for (const res of clientSet) {
        res.write(`data: ${json}\n\n`);
    }
}

module.exports = {
    addClient,
    sendToClients,
};
