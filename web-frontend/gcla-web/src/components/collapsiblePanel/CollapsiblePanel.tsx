import {useCallback, useState} from "react";
import styles from "./CollapsiblePanel.module.scss"
import { DownOutlined } from '@ant-design/icons';

interface CollapsiblePanelProps {
    children: React.ReactNode;
    title: string;
}

export default function CollapsiblePanel({children, title} : CollapsiblePanelProps) {
    const [isOpen , setIsOpen] = useState(false);

    const toggle = useCallback(() => {
        setIsOpen(!isOpen);
    }, [isOpen]);

    return (
        <div className={styles.collapsiblePanelContainer}>
            <button
                onClick={toggle}
                className={styles["collapsibleButton"]}>
                <DownOutlined className={styles[isOpen ? "iconContainerOpen" : "iconContainer"]} />
                {title}
            </button>
            <div className={styles[isOpen ? "collapsiblePanel" : "collapsiblePanelClosed"]}>
                {children}
            </div>
        </div>
    )
}