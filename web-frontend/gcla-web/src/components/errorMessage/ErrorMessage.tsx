import styles from "./ErrorMessage.module.scss"
import GoHomeButton from "@components/GoHomeButton.tsx";
import ErrorIcon from "@/assets/error_icon.svg";

interface ErrorMessageProps {
    message?: string,
    details?: string,
}

export default function ErrorMessage({ message, details }: ErrorMessageProps) {
    return (
        <div className={styles.errorMessageWrapper}>
            <div className={styles.errorMessageContainer}>
                <img className={styles.errorMessageIcon} src={ErrorIcon} alt={"Error icon"}/>
                <div className={styles.errorMessageText}>
                    <span className={styles.errorMessageHeader}>Something went wrong...</span>
                    <span className={styles.errorMessageReason}>{message || "No error message."}</span>
                    {details ?
                        <span className={styles.errorMessageDetails}>{details}</span> : null
                    }
                </div>
            </div>
            <div className={styles.backButtonContainer}>
                <GoHomeButton/>
            </div>
        </div>
    )
}