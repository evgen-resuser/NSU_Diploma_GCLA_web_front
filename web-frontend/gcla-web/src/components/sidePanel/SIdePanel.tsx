import {type ReactNode, useCallback, useState} from "react";
import styles from "./SidePanel.module.scss"
import {CloseOutlined, RightOutlined} from "@ant-design/icons"

interface SidePanelProps {
    children: ReactNode;
    headerContent?: ReactNode;
}

export default function SidePanel({children, headerContent} : SidePanelProps) {

    const [isOpen, setIsOpen] = useState<boolean>(true);

    const handleHide = useCallback(() => {
        setIsOpen(!isOpen);
    }, [isOpen]);

    return (
        <>
            {isOpen ?
                <div className={styles.sidePanel}>
                    <div className={styles.sidePanelHeader}>
                        <div>
                            {headerContent}
                        </div>
                        <button
                            onClick={handleHide}
                            className={styles.sidePanelCloseButton}
                        >
                            <CloseOutlined/>
                        </button>
                    </div>
                    <div className={styles.sidePanelChildrenContainer}>
                        {children}
                    </div>
                </div>
                :
                <div className={styles.sidePanelClosed}>
                    <button
                        onClick={handleHide}
                        className={styles.sidePanelOpenButton}
                    >
                        <RightOutlined />
                    </button>
                </div>
            }
        </>
    );
}