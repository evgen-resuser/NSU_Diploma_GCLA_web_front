import styles from "./FloatingButton.module.scss"

interface FloatingButtonProps {
    title?: string;
    onClick: () => void;
    icon?: React.ReactNode;
    color?: string;
    backgroundColor?: string;
    position? : "BottomLeft";
}

export default function FloatingButton(
    {title, onClick = () => {}, backgroundColor, color, icon, position = "BottomLeft"} :
    FloatingButtonProps)
{

    return (
        <button
            onClick={onClick}
            className={`${styles.floatingButton} ${styles["position" + position]}`}
            style={{
                backgroundColor: backgroundColor || "white",
            }}
        >
            {icon || null}
            <span style={{color: color || "black",}}>
                {title || null}
            </span>
        </button>
    );
}