import config from "../config.ts";
import axios from "axios";

export interface FileObject {
    img?: File,
    config?: File,
    javaVar?: string,
    gcType?: string,
    logs?: File,
}

export default class fileUtils {

    static async uploadData(data: FileObject) {
        let fullUrl;
        const formData = new FormData();

        //FIXME: non-latin names are messed up

        if (data.img) {
            fullUrl = `${config.base}/upload/pic`;
            formData.append("image", data.img);
        } else if (data.logs) {
            fullUrl = `${config.base}/upload/file`;
            formData.append("logs", data.logs);
            formData.append("javaVer", data.javaVar || "");
            formData.append("gcType", data.gcType || "");
            formData.append("config", data.config || "");
        } else {
            throw new Error("No file uploaded");
        }

        return axios.post(fullUrl, formData, {
            headers: {
                'Content-Type': 'multipart/form-data; charset=UTF-8'
            }
        });
    }

    static async getRecents() {
        const fullUrl = `${config.base}/recent`;
        return axios.get(fullUrl);
    }

}