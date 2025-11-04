const Busboy = require('busboy');
const { parseFile } = require("../../parser/mockParser.js");
const { getRecents } = require("../../parser/fileStorage.js");

exports.isUploaded = (_, res) => {
    setTimeout(() => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({recent: getRecents()}));
    }, 500);
}

exports.uploadPic = (req, res) => {
  const busboy = Busboy({ headers: req.headers });
  
  const result = {
    logs: null,
    type: "image",
  };

  busboy.on("file", (fieldname, file, filename) => {
    file.on('end', () => {
      if (fieldname === 'image') {
        result.logs = filename.filename;
      }
    });

    file.resume();
  });

  busboy.on('finish', () => {
    if (!result.logs) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Missing required image' }));
      return;
    }

    const id = parseFile(result)

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Upload complete', fileId: id }));
  });

  req.pipe(busboy);
};

exports.uploadFile = (req, res) => {
  const busboy = Busboy({ headers: req.headers });
  
  const result = {
    logs: null,
    config: null,
    javaVer: req.query?.javaVer || null,
    gcType: req.query?.gcType || null,
    type: "file",
  };

  busboy.on("file", (fieldname, file, filename) => {
    file.on('end', () => {
      if (fieldname === 'logs') {
        result.logs = filename.filename;
      } else if (fieldname === 'config') {
        result.config = filename.filename;
      }
    });

    file.resume();
  });

  busboy.on('finish', () => {
    if (!result.logs) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Missing required log file' }));
      return;
    }

    const id = parseFile(result)

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Upload complete', fileId: id }));
  });

  req.pipe(busboy);
};
