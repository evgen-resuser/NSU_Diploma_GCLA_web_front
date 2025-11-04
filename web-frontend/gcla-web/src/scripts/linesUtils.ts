import config from "../config.ts";
import axios from "axios";

export function getLines(fileId: string | null, first: number, last: number, metric : string) {
    if (!fileId) throw new Error("No fileId!");

    const fullUrl = `${config.base}/parsed/getLines?fileId=${fileId}&start=${first}&stop=${last}&metric=${metric}`;

    return axios.get(fullUrl);
}
