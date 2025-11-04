const { sendToClients } = require("../sse/sseManager");
const {uploadNewFile, updatefile, getFile} = require("../storage/storageManager")
const { v4: uuidv4 } = require('uuid');

const mockMetrics = {
  root: [
    "metric1",
    {
      subfolder: [
        "submetric1",
        "submetric2",
        {
          deepFolder: ["subsubmetric1"]
        }
      ]
    },
    "metric2",
  ]
};

function parse(file) {
    const fileId = uuidv4();
    file.status = "waiting";

    uploadNewFile(fileId, file);

    setTimeout(() => {
        updatefile(fileId, {status: "done", metrics: mockMetrics});
        sendToClients(fileId, getFile(fileId));
    }, 10000)

    return fileId;
}

module.exports = {
    parse,
};
