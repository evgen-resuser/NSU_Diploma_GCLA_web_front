const MAX_POINTS_COUNT=200;
const MAX_DIFF_SIZE=10;

const points = [
        [], [], []
];
const chart = {
    legend: [
        "chart1", "chart2", "chart3"
    ],
    points: []
};
let lastId = 0;

function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}

function RandomPointEntry(x, lastPoint = null) {
    this.coords = [x, (lastPoint?.coords[1] || 0)+getRandomArbitrary(-MAX_DIFF_SIZE, MAX_DIFF_SIZE)];
    this.id = lastId++;
    return this;
}

(function generateChart() {
    console.log("generating the chart...");

    let isNeg = false;
    let count = 0;
    
    for (let j = 0; j < chart.legend.length; j++) {
        for (let i = 0; i < MAX_POINTS_COUNT; i++) {
            //points[j].push(new RandomPointEntry(i, points[j][i-1] || null));
            points[j].push({id: lastId++, coords: [i, isNeg ? (j+1) : -(j+1)]});
            if (count++ > 10) {
                count = 0;
                isNeg = !isNeg;
            } 
        }
    }
})();

function getPoints(start, end, isAbs = false) {
    const resP = [[], [], []];

    let s, e;

    if (isAbs) {
        s = start;
        e = end;
    } else {
        s = Math.floor((start * MAX_POINTS_COUNT) / 100);
        e = Math.ceil((end * MAX_POINTS_COUNT) / 100);
    }

    for (let j = 0; j < chart.legend.length; j++) {
        for (let i = s; i < e; i++) {
            resP[j].push(points[j][i]);
        }
    }

    const res = {...chart, points: resP}

    return res;
}

module.exports = {
    getPoints
}