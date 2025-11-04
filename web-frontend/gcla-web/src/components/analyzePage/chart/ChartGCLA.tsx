import {useRef, useEffect, useState, useCallback, useContext} from 'react'
import * as echarts from "echarts";
import ErrorMessage from "@components/errorMessage/ErrorMessage";
import ChartUtils from "@scripts/chartUtils";
import type {PayloadType} from "@/types/chartTypes";
import {IdContext} from "@scripts/contexts";

const DEBOUNCE_DELAY = 500;

export default function ChartGCLA() {
    const chartRef = useRef<HTMLDivElement>(null);
    const chartInstanceRef = useRef<echarts.ECharts | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const fileId = useContext(IdContext);

    const [error, setError] = useState<string | null>(null);

    const initChart = () => {
        if (!chartRef.current) return null;
        const chart = echarts.init(chartRef.current);
        chartInstanceRef.current = chart;
        return chart;
    }

    const loadInitOptions = (chart: echarts.ECharts) => {
        ChartUtils.prepareOptions()
            .then(o => {
                chart.setOption(o);
            })
            .catch(e => {
                setError(e.message ?? "We don't know why...");
            })
    }

    const handleDataZoom = useCallback ((payload: PayloadType) => {
        if (!fileId) return;

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            ChartUtils.getNewPointsOptions(fileId, "", payload.start, payload.end)
                .then(o => chartInstanceRef.current?.setOption(o))
                .catch(e => setError(e.message));
        }, DEBOUNCE_DELAY);
    }, [fileId]);

    useEffect(() => {
        const chart = initChart();
        if (!chart) return;

        loadInitOptions(chart);

        const observer = new ResizeObserver(() => {
            chart.resize();
        });
        observer.observe(chartRef.current!);

        chart.on("dataZoom", handleDataZoom);

        return () => {
            chart.dispose();
            observer.disconnect();
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            chartInstanceRef.current = null;
        }
    }, [handleDataZoom]);

    if (!fileId) {
        return <ErrorMessage
            message={"An error while loading the chart occurred"}
            details={"No fileId provided."}
        />;
    }

    if (error) {
        return <ErrorMessage
            message={"An error while fetching the chart occurred"}
            details={error}
        />;
    }

    return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
}