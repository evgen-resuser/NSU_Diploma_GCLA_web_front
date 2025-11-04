import {useEffect, useState} from "react";
import fileUtils from "../scripts/fileUtils.ts";
import type {RecentFilesType} from "../types/types.ts";

export default function useCheck() {

    const [error, setError] = useState<string | null>(null);
    const [recentFiles, setRecentFiles] = useState<RecentFilesType[]>([]);

    useEffect(() => {
        let intervalId: NodeJS.Timeout | null = null;

        const check = async () => {
            try {
                const res = await fileUtils.getRecents();
                setRecentFiles(res.data.recent || []);

                setError(null);
                if (intervalId) {
                    console.log("connected!")
                    clearInterval(intervalId);
                    intervalId = null;
                }

            } catch {
                setError("Server error!");

                if (!intervalId) {
                    intervalId = setInterval(() => {
                        console.log("retrying...")
                        check();
                    }, 10000);
                }
            }
        }

        check().then();

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, []);

    return { recentFiles, error };
}