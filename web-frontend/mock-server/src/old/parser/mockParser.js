const { v4: uuidv4 } = require('uuid');
const { sendToClients } = require('../sse/sseManager');
const { setFile, getFile } = require('./fileStorage');
const {createFile} = require("../utils/fileGenerator")

const parseFile = (file) => {

    const fileId = uuidv4();
    file.status = "waiting";

    setFile(fileId, file);

    setTimeout(() => {
        console.log(fileId + " finished");

        const result = {
            ...file,
            status: "done",
        };

        setFile(fileId, result);
        createFile(fileId);
        sendToClients(fileId, getFile(fileId));
    }, 10000);

    return fileId;
}

module.exports = {
    parseFile,
    getStrings
}