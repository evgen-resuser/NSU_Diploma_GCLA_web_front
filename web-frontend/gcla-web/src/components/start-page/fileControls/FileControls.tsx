import {Button, Select, Upload, type UploadProps} from "antd";
import {UploadOutlined} from "@ant-design/icons";
import CollapsiblePanel from "../../collapsiblePanel/CollapsiblePanel.tsx";
import styles from "./FileControls.module.scss"
import {javaVerOpts, gcNameOpts} from "./dropdownValues.ts";
import type {FileObject} from "@scripts/fileUtils";
import {useMemo} from "react";

const { Option } = Select;

interface FileControlsProps {
    infoSetter: <K extends keyof FileObject>(key: K, value: FileObject[K]) => void;
}

export default function FileControls({ infoSetter }: FileControlsProps) {

    const uploadLogs = useMemo<UploadProps>(
        () => ({
            beforeUpload: (file) => {
                infoSetter("logs", file);
                return false;
            },
            multiple: false,
        }),
        [infoSetter]
    );

    const uploadConfig = useMemo<UploadProps>(
        () => ({
            beforeUpload: (file) => {
                infoSetter("config", file);
                return false;
            },
            multiple: false,
        }),
        [infoSetter]
    );

    return (
        <div className={styles.fileControlsContainer}>
            <div className={styles.uploadLogsButtonContainer}>
                <Upload {...uploadLogs}>
                    <Button icon={<UploadOutlined />}>Pick a log file...</Button>
                </Upload>
            </div>
            <CollapsiblePanel title={"Optional settings"}>
                <div className={styles.collapsibleContent}>
                    <Upload {...uploadConfig}>
                        <Button icon={<UploadOutlined />}>Pick a config file...</Button>
                    </Upload>
                    <Select
                        placeholder="Select a java version"
                        onSelect={(value) => infoSetter("javaVar", value)}
                    >
                        {javaVerOpts.map((opt) => (
                            <Option key={opt.value} value={opt.value}>{opt.label}</Option>
                        ))}
                    </Select>
                    <Select
                        placeholder="Select a GC type"
                        onSelect={(opt) => infoSetter("gcType", opt)}
                    >
                        {gcNameOpts.map((opt) => (
                            <Option key={opt.value} value={opt.value}>{opt.label}</Option>
                        ))}
                    </Select>
                </div>
            </CollapsiblePanel>
        </div>
    );
}