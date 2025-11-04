import SidePanel from "@components/sidePanel/SIdePanel.tsx";
import styles from "./AnalyzePage.module.scss"
import {Skeleton} from "antd";
import TreeFileStructure from "../../components/analyzePage/TreeFileStructure/TreeFileStructure.tsx";
import {useCallback, useContext, useMemo, useState} from "react";
import WorkPanel from "./workPanel/WorkPanel.tsx";
import GoHomeButton from "@components/GoHomeButton.tsx";
import ErrorMessage from "@components/errorMessage/ErrorMessage.tsx";
import {IdContext} from "@scripts/contexts";
import useSSE from "@/hooks/useSSE";

export default function AnalyzePage() {

    const fileId = useContext(IdContext);
    const [activeMetric, setActiveMetric] = useState<string | null>(null);
    const {status, data} = useSSE(fileId);

    const handleMetricClick = useCallback((value: string) => {
        setActiveMetric(value);
    }, []);

    const headerButtons = useMemo(() =>  (
        <GoHomeButton/>
    ), []);

    const sidePanel = useMemo(() => {
        if (!data || data.type === "image") return <div/>;

        return (
            <SidePanel headerContent={headerButtons}>
                <div className={styles.metricsContainer}>
                    {status === "waiting" ? (
                        <Skeleton active />
                    ) : (
                        <TreeFileStructure data={data.metrics} onClick={handleMetricClick} />
                    )}
                </div>
            </SidePanel>
        );
    }, [data, headerButtons, status, handleMetricClick]);

    if (!fileId) {
        return (
            <ErrorMessage message={"No fileID provided."}/>
        );
    }

    if (status === "error") {
        return (
            <ErrorMessage message={data?.error}/>
        );
    }

    return (
        <div className={styles.analyzePageContainer}>
            {sidePanel}
            <WorkPanel
                activeMetric={activeMetric}
                status={status}
                type={data?.type || "file"}
            />
        </div>
    );
}