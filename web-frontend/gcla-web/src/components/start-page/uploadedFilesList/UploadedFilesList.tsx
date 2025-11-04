import styles from "./UploadedFilesList.module.scss"
import {
    ClockCircleOutlined,
    ExclamationCircleTwoTone,
    CheckCircleTwoTone,
    QuestionCircleOutlined,

    FileUnknownOutlined,
    PictureOutlined,
    FileTextOutlined
} from '@ant-design/icons'
import {useCallback} from "react";
import type {RecentFilesType, UploadTypes} from "@/types/types";
import {Space} from "antd";

interface RecentFilesListProps {
    items: RecentFilesType[],
    navigateCallback: (id: string) => void;
}

const trimFileName = (name: string, maxLen: number = 35) => {
    if (!name) return "No name";
    if (name.length <= maxLen) return name;
    return name.slice(0, maxLen) + "...";
}

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'waiting':
            return <ClockCircleOutlined
                title={"Parsing in progress..."}
            />;
        case 'error':
            return <ExclamationCircleTwoTone
                twoToneColor={"#c33c1e"}
                title={"Error while parsing the file."}
            />;
        case 'done':
            return <CheckCircleTwoTone
                twoToneColor={"#3069d5"}
                title={"Parsing finished."}
            />;
        default:
            return <QuestionCircleOutlined
                title={"Unknown status."}
            />;
    }
}

const getFileTypeIcon = (type? : UploadTypes) => {
    switch (type) {
        case 'file':
            return <FileTextOutlined />;
        case 'image':
            return <PictureOutlined />;
        default:
            return <FileUnknownOutlined />;
    }
}

export default function UploadedFilesList({items, navigateCallback} : RecentFilesListProps) {

    const handleClick = useCallback((id: string) => {
        navigateCallback(id);
    }, [navigateCallback]);

    if (!items || !items.length) {
        return (
            <div className={styles.noRecents}>
                No recent files.
            </div>
        );
    }

    return (
        <div className={styles.uploadedListContainer}>
            <ul>
                {items?.map((item, index) =>
                    <li
                        key={`${item.name}-${index}`}
                        className={styles.recentFileEntry}
                        onClick={() => handleClick(item.id)}
                    >
                        <Space>
                            {getFileTypeIcon(item.type)}
                            <span title={item.name}>
                                {trimFileName(item.name)}
                            </span>
                        </Space>
                        {getStatusIcon(item.status)}
                    </li>
                )}
            </ul>
        </div>
    );
}