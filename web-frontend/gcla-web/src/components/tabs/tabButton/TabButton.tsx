import styles from "./Tabs.module.scss";

export function TabButton(
    { title, isActive, onClick }: { title: string, isActive: boolean, onClick: () => void }
) {

    const click = () => {
        if (!isActive) onClick();
    }

    return (
        <button onClick={click} className={isActive ? styles.tabButtonActive : styles.tabButton}>
            <span>{title}</span>
        </button>
    )
}