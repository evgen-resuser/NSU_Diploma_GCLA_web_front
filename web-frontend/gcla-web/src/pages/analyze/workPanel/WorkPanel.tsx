import styles from "./WorkPanel.module.scss"
import type {Status, UploadTypes} from "@/types/types";
import {Spin} from "antd";
import {LoadingOutlined} from '@ant-design/icons';
import {useMemo} from "react";
import GoHomeButton from "@components/GoHomeButton";
import ChartGCLA from "@components/analyzePage/chart/ChartGCLA";
import LinesListComponent from "@components/analyzePage/linesList/LinesListComponent";
import TabsContainer from "@components/tabs/TabsContainer";
import Header from "@components/header/Header";

interface WorkPanelProps {
    activeMetric: string | null;
    status: Status | null;
    type: UploadTypes;
}

export default function WorkPanel({ activeMetric, status, type }: WorkPanelProps) {

    const headerElementsLogs = useMemo(() => (
        <div>
        </div>
    ), []);

    const headerElementsImg = useMemo(() => (
        <GoHomeButton/>
    ), []);

    const tabs = useMemo(() => [
        {
            name: "Chart",
            content: <ChartGCLA/>
        },
        {
            name: "Logs",
            content: <LinesListComponent
                onClick={(id) => {
                    console.log(id)}
                }
                activeMetric={activeMetric}
            />,
        },
    ], [activeMetric])

    if (status === "waiting") {
        return (
            <div className={styles.noneActiveMetricScreen}>
                <Spin
                    indicator={<LoadingOutlined spin />}
                    size="large"
                />
            </div>
        );
    }

    if (type === "image") {
        return (
            <div style={{display: "flex", flexDirection: "column", height: "100vh"}}>
                <Header title={"Parsed image"} headerElementsContainer={headerElementsImg} />
                <ChartGCLA/>
            </div>
        );
    }

    if (!activeMetric) {
        return (
            <div className={styles.noneActiveMetricScreen}>
                <div>
                    <span>Select the metric to view from the list on the left.</span>
                </div>
            </div>
        );
    }

    return (
        <div style={{display: "flex", flexDirection: "column", height: "100vh"}}>
            <Header title={activeMetric} headerElementsContainer={headerElementsLogs} />
            <TabsContainer
                tabs={tabs}
                direction={"bottom"}
                buttonsContainerStyles={{backgroundColor: "white", borderTop: "1px solid #dddddd"}}
                containerStyle={{height: "100%"}}
            />
        </div>
    );
}