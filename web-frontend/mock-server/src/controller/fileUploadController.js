const {parse} = require("../parser/mockParser");
const Busboy = require('busboy');

function uploadFile(req, res) {
    const busboy = Busboy({ headers: req.headers });

    const result = {
      name: null,
      config: null,
      javaVer: req.query?.javaVer || null,
      gcType: req.query?.gcType || null,
      type: "file",
    };
  
    busboy.on("file", (fieldname, file, filename) => {
      file.on('end', () => {
        console.log(filename);
        
        if (fieldname === 'logs') {
          result.name = filename.filename;
        } else if (fieldname === 'config') {
          result.config = filename.filename;
        }
      });
  
      file.resume();
    });
  
    busboy.on('finish', () => {
      if (!result.name) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing required log file' }));
        return;
      }
  
      const id = parse(result)
  
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Upload complete', fileId: id }));
    });
  
    req.pipe(busboy);
}

function uploadPic(req, res) {
  const busboy = Busboy({ headers: req.headers });

  const result = {
    name: null,
    type: "image"
  };

  busboy.on("file", (fieldname, file, filename) => {
    file.on('end', () => {
      result.name = filename.filename;  
    });

    file.resume();
  });

  busboy.on('finish', () => {
    if (!result.name) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Missing required picture file' }));
      return;
    }

    const id = parse(result)

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Upload complete', fileId: id }));
  });

  req.pipe(busboy);
}

module.exports = {
    uploadFile,
    uploadPic
}
