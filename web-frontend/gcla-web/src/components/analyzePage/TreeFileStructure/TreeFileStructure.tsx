import type {Metrics} from "@/types/types";
import {useState} from "react";
import styles from "./TreeFileStructure.module.scss";
import {RightCircleOutlined, DownCircleOutlined} from "@ant-design/icons";
import {Space} from "antd";

interface TreeFileStructureProps {
    data?: Metrics;
    onClick: (value: string) => void;
}

interface FolderProps {
    name: string;
    childrenNodes: Metrics[];
    depth: number;
    onLeafClick: (value: string) => void;
}

export default function TreeFileStructure({data, onClick} : TreeFileStructureProps) {

    if (!data) return null;

    return (
        <div>
            {renderNode(data, 1, onClick)}
        </div>
    );
}

function renderNode(node: Metrics, depth: number, onClick: (value: string) => void) {
    if (typeof node === 'string') {
        return (
            <div
                className={styles.treeNode}
                onClick={() => onClick(node)}
            >
                {node}
            </div>
        );
    }

    return (
        <>
            {Object.entries(node).map(([folderName, children]) => (
                <Folder
                    key={folderName}
                    name={folderName}
                    childrenNodes={children}
                    depth={depth}
                    onLeafClick={onClick}
                />
            ))}
        </>
    );
}

function Folder({ name, childrenNodes, depth, onLeafClick }: FolderProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={styles.treeNode}
            >
                <Space>
                    {isOpen ?
                        <DownCircleOutlined/>
                        :
                        <RightCircleOutlined/>
                    }
                    {name}
                </Space>
            </div>
            {isOpen && (
                <div className={styles.treeFolderOpen}>
                    {childrenNodes.map((child, idx) => (
                        <div key={idx}>
                            {renderNode(child, depth + 1, onLeafClick)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
