import styles from "./StartPage.module.scss"
import UploadSection from "@components/start-page/uploadSection/UploadSection";

export default function StartPage() {

    return (
        <div className={styles.startPageContainer}>
            <div className={styles.welcomeLabel}>
                <span>Welcome to GCLA</span>
            </div>
            <UploadSection />
        </div>
    )

}