import styles from "../../../pages/upload/StartPage.module.scss";
import {Button, message} from "antd";
import { useNavigate } from 'react-router-dom';
import {useCallback, useMemo, useState} from "react";
import fileUtils, {type FileObject} from "@scripts/fileUtils";
import useCheck from "@/hooks/useCheck";
import FileControls from "@components/start-page/fileControls/FileControls";
import ImageControls from "@components/start-page/imageControls/ImageControls";
import UploadedFilesList from "@components/start-page/uploadedFilesList/UploadedFilesList";
import TabsContainer from "@components/tabs/TabsContainer";

export default function UploadSection() {
    const navigate = useNavigate();
    const [messageApi, contextHolder] = message.useMessage();
    const [dataToUpload, setDataToUpload] = useState<FileObject>({});
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const {recentFiles, error} = useCheck();

    const dataSetter = useCallback(<K extends keyof FileObject>(key: K, value: FileObject[K]) => {
        setDataToUpload(prev => ({ ...prev, [key]: value }));
    }, []);

    const navigateTo = useCallback((id: string) => {
        navigate(`/file?fileId=${id}`);
    }, [navigate]);

    const tabs = useMemo(() => [
        {
            name: "Log file",
            content: <FileControls infoSetter={dataSetter} />,
        },
        {
            name: "Image",
            content: <ImageControls infoSetter={dataSetter} />,
        },
        {
            name: "Recent files",
            content: <UploadedFilesList navigateCallback={navigateTo} items={recentFiles}/>
        }
    ], [dataSetter, navigateTo, recentFiles]);

    const uploadFiles = () => {
        if (error) {
            messageApi.error("The server is temporally unavailable. Try again later.");
            return;
        }

        if (!dataToUpload?.img && !dataToUpload?.logs) {
            messageApi.warning("No file/image picked.");
            return;
        }
        setIsLoading(true);
        fileUtils.uploadData(dataToUpload)
            .then(res => navigateTo(res.data.fileId))
            .catch(res => messageApi.error("Upload failed. " + res.response.data.error || ""))
            .finally(() => setIsLoading(false));
    }

    return (
        <div className={styles.uploadModal}>
            {contextHolder}
            <TabsContainer tabs={tabs} onChange={() => setDataToUpload({})}/>
            <div className={styles.actionsContainer}>
                <Button
                    onClick={uploadFiles}
                    loading={isLoading}
                >Upload</Button>
            </div>
        </div>
    );
}