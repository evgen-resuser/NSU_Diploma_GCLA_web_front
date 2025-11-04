import type {LinesTransferObject} from "@/types/types";
import {useEffect, useRef, useState, type UIEvent, useCallback, useContext} from "react";
import {getLines} from "@scripts/linesUtils";
import styles from "./LinesListComponent.module.scss"
import {IdContext} from "@scripts/contexts";
import ErrorMessage from "@components/errorMessage/ErrorMessage.tsx";

const LINE_HEIGHT_PX = 30;
const LINES_PER_PAGE = 100;
const DEBOUNCE_TIME_MS = 500;

interface LinesListComponentProps {
    onClick: (id: number) => void;
    activeMetric: string | null;
}

export default function LinesListComponent({onClick, activeMetric} : LinesListComponentProps) {

    const fileId = useContext(IdContext);
    const [data, setData] = useState<LinesTransferObject>();
    const [visibleRange, setVisibleRange] = useState({start: 0, end: LINES_PER_PAGE});
    const timeoutRef = useRef<NodeJS.Timeout>(null);
    const [error, setError] = useState<string | null>(null);

    const fetchLines = useCallback((start: number, stop : number) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            getLines(fileId, start, stop, activeMetric || "")
                .then(res => {
                    setData(res.data);
                })
                .catch((e) => {
                    setError(e.message);
                });
        }, DEBOUNCE_TIME_MS)
    }, [activeMetric, fileId]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    useEffect(() => {
        fetchLines(0, LINES_PER_PAGE);
    }, [activeMetric, fetchLines]);

    const handleScroll = (event : UIEvent<HTMLElement> ) : void => {
        event.stopPropagation();

        const target = event.target as HTMLElement;
        const yOffset = target.scrollTop;
        const currentLine = Math.floor(yOffset / LINE_HEIGHT_PX);
        const startLine = Math.max(0, currentLine - LINES_PER_PAGE);
        const endLine = Math.min((data?.total || 0), currentLine + LINES_PER_PAGE * 2);

        if (startLine !== visibleRange.start || endLine !== visibleRange.end) {
            setVisibleRange({start: startLine, end: endLine});
            fetchLines(startLine, endLine);
        }
    }

    const renderLinesList = () => {
        const lines = [];

        for (let i = visibleRange.start; i < visibleRange.end; i++) {
            lines.push(
                <li
                    key={i}
                    className={`${styles.lineEntry} ${(i % 2) ? styles.lineOdd : ""}`}
                    onClick={() => onClick(i)}
                >
                    {i} {data?.lines[i] || "loading..."}
                </li>
            );
        }

        return lines;
    }

    function calculateTopPadding() {
        return visibleRange.start * LINE_HEIGHT_PX;
    }

    if (error) return <ErrorMessage message={"An error while fetching the lines occurred."} details={error} />

    if (!data) return null;

    return (
        <div style={{maxHeight: "100%", overflow: "auto"}} onScroll={handleScroll}>
            <ul style={{ height: data.total * LINE_HEIGHT_PX * 1.1, overflow: "hidden" }}>
                <div style={{ paddingTop: calculateTopPadding() }}>
                    {renderLinesList()}
                </div>
            </ul>
        </div>
    );
}