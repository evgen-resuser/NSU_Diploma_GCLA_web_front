const processedResults = new Map([
    ["1234-6546", {
        status: 'done',
        logs: "very_big_file.log",
        config: null,
        javaVer: "11",
        gcType: null,
        type: "file"
    }],
    ["4321-3456", {
        status: 'error',
        logs: "bad.log",
        config: null,
        javaVer: null,
        gcType: null,
        error: "lol gimme a valid file pls!!!!!",
        type: "file"
    }],
    ["1887-6546", {
        status: 'waiting',
        logs: "tralaleloTralala",
        config: "config",
        javaVer: "21",
        gcType: "Parallel",
        type: "file",
    }],
]);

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

const mockImageMetrics = ["image"];

const parsedFiles = new Map([
    ["1887-6546", {
        status: 'waiting',
        metrics: null,
    }],
]);

function getFile(id) {
    return parsedFiles.get(id) || {status: "error", error: "No such parsed file"};
}

function setFile(id, data) {
    processedResults.set(id, data);

    let parsed;
    if (data.type === "file") {
        parsed = {
            metrics: mockMetrics,
            status: data.status,
            type: "file"
        };
    } else {
        parsed = {
            metrics: mockImageMetrics,
            status: data.status,
            type: "image"
        };        
    }

    parsedFiles.set(id, parsed);
}

function getRecents() {
    return Array.from(processedResults, ([id, data]) => ({ id, ...data }));
}

module.exports = {
    getFile,
    setFile,
    getRecents,
};