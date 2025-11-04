import styles from "./Header.module.scss";
import type {ReactNode} from "react";

interface HeaderProps {
    title: string,
    headerElementsContainer?: ReactNode;
}

export default function Header({title, headerElementsContainer} : HeaderProps) {
    return (
        <div className={styles.headerContainer}>
            <span className={styles.headerTitle}>{title}</span>
            {headerElementsContainer}
        </div>
    );
}