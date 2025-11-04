export type Status = ('waiting' | 'error' | 'ready');
export type UploadTypes = "file" | "image";

export type Metrics = string | { [folderName: string]: Metrics[] };

export interface RecentFilesType {
    id: string;
    name: string;
    status: Status;
    config?: string;
    javaVer?: string;
    gcType?: string;
    type?: UploadTypes;
}

export interface SSEResponse {
    error?: string;
    metrics?: Metrics;
    status: Status;
    type: UploadTypes
}

export interface LinesTransferObject {
    lines: {[key: number]: string};
    total: number;
}
