export type Coords = [number, number];

export interface Point {
    coords: Coords,
    id: number
}

export interface SeriesEntry {
    name: string,
    type: "line",
    data: Coords[],
}

export interface OptionsType {
    xAxis?: {
        type: string;
    },
    yAxis?: {
        type: string;
    },
    legend?: {
        data: string[],
    },
    series?: SeriesEntry[],
}

 export interface ChartDto {
    legend: string[],
    points: Point[][],
}

export interface PayloadType {
    start: number,
    end: number,
    type: "dataZoom"
}
