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

const storage = new Map(
    [
        ["1234-6546", {
            status: 'done',
            name: "very_big_file.log",
            config: null,
            javaVer: "11",
            gcType: null,
            type: "file",
            metrics: mockMetrics,
        }],
        ["4321-3456", {
            status: 'error',
            name: "bad.img",
            config: null,
            javaVer: null,
            gcType: null,
            error: "lol gimme a valid file pls!!!!!",
            type: "image",
            metrics: null,
        }],
        ["1887-6546", {
            status: 'waiting',
            name: "tralaleloTralala",
            config: "config",
            javaVer: "21",
            gcType: "Parallel",
            type: "file",
            metrics: mockMetrics,
        }],
    ]
);

function uploadNewFile(fileId, file) {
  storage.set(fileId, file);
}

function getFile(fileId) {
    return storage.get(fileId);
}

function updatefile(fileId, newVals) {
  const old = storage.get(fileId);
  const upd = {
    ...old,
    ...newVals
  };
  storage.set(fileId, upd);
}

function getUploadedFilesList() {
    return Array.from(storage.entries()).map(([key, value]) => ({
    id: key,
    ...value
  }));
}

module.exports = {
    uploadNewFile, 
    getFile,
    updatefile,
    getUploadedFilesList,
};
