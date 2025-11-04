import {useEffect, useState} from "react";
import config from "../config.ts";
import type {SSEResponse, Status, UploadTypes} from "@/types/types";

export default function useSSE(
    fileId : string | null,
    fileType : UploadTypes = "file"
) {
    const [status, setStatus] = useState<Status>('waiting');
    const [data, setData] = useState<SSEResponse | null>();

    useEffect(() => {
        if (!fileId) {
            setStatus('error');
            return;
        }

        const eventSource = new EventSource(`${config.base}/file?fileId=${fileId}&fileType=${fileType}`);

        eventSource.onmessage = (event) => {
            const message = JSON.parse(event.data);

            if (message.status === 'done') {
                setStatus('ready');
                eventSource.close();
            } else if (message.status === 'error') {
                setStatus('error');
                eventSource.close();
            }
            setData(message);
        };

        eventSource.addEventListener("error", (event : MessageEvent) => {
            const message = JSON.parse(event.data);
            setStatus("error");
            setData(message);
            eventSource.close();
        });

        return () => {
            eventSource.close();
        };
    }, [fileId, fileType]);

    return {status, data};
}