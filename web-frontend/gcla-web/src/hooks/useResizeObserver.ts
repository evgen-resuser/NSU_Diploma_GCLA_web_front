import {type RefObject, useEffect} from "react";

export function useResizeObserver(
    ref : RefObject<HTMLDivElement | null>,
    callback ?: () => void,
) {
    useEffect(() => {
        if (!ref.current) return;

        const observer = new ResizeObserver(() => {
            callback?.();
        })

        observer.observe(ref.current);

        return () => {
            observer.disconnect();
        }
    }, [ref, callback]);
}