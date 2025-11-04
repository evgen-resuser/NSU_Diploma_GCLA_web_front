import config from "../config.ts";
import axios from "axios";
import type {ChartDto, Coords, OptionsType, Point, SeriesEntry} from "@/types/chartTypes";

function processPoints(points: Point[][]){

    const res = [];

    for (const series of points) {
        const coords = [];
        for (const point of series) {
            if (!point) continue;
            coords.push(point.coords);
        }
        res.push(coords);
    }

    return res;
}

function processSeries(data: Coords[][], legend: string[]) : SeriesEntry[] {
    const res : SeriesEntry[] = [];

    for (let i = 0; i < data.length; i++) {
        const entry : SeriesEntry = {
            name: legend[i],
            data: data[i],
            type: "line",
        };
        res.push(entry);
    }

    return res;
}

export default class ChartUtils {
    static async prepareOptions() {
        try {
            const response = await this.getPoints("а", "а", 0, 100);
            const data : ChartDto = response.data;

            const parsedPointsArray = processPoints(data.points);

            return {
                legend: {
                    top: 20,
                    left: "center",
                    data: data.legend,
                },
                xAxis: {
                    type: "value",
                    scale: true
                },
                yAxis: {
                    type: "value",
                },
                dataZoom: [
                    {
                        type: 'slider',
                        start: 0,
                        end: 100,
                        height: 40,
                    }
                ],
                dataZoomPoints: parsedPointsArray,
                dataZoomLock: true,
                series: processSeries(parsedPointsArray, data.legend),
                animation: false,
                toolbox: {
                    feature: {
                        dataZoom: {
                            show: true
                        }
                    }
                },
            } as OptionsType;
        } catch (e) {
            console.log(e);
            throw e;
        }
    }

    static async getPoints(fileId: string, metric: string, from: number, to: number) {
        //if (!fileId || !metric || !from || !to) throw new Error("Not enough arguments!");

        const fullUrl = `${config.base}/parsed/getPoints?start=${from}&end=${to}&metric=${metric}&fileId=${fileId}`;

        return axios.get<ChartDto>(fullUrl, {});
    }

    static async getNewPointsOptions(fileId: string, metric: string, from: number, to: number) {
        try {
            const response = await this.getPoints(fileId, metric, from, to);
            const data : ChartDto = response.data;
            const parsedPointsArray = processPoints(data.points);

            return {
                series: processSeries(parsedPointsArray, data.legend),
                dataZoom: [
                    {
                        type: 'slider',
                        start: from,
                        end: to,
                        height: 40,
                    }
                ],
            }
        } catch (e) {
            console.log(e);
            throw e;
        }
    }

}