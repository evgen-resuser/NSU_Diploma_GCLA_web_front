import styles from "./TabsContainer.module.scss";
import {type JSX, type UIEventHandler, useState} from "react";
import {TabButton} from "./tabButton/TabButton.tsx";

interface TabEntry {
    name: string,
    content: JSX.Element
}

interface TabsContainerProps {
    tabs: TabEntry[],
    onChange?: () => void,
    direction?: "top" | "bottom";
    buttonsContainerStyles?: object;
    containerStyle?: object;
    onScroll?: UIEventHandler;
}

export default function TabsContainer(
    {tabs, onChange, direction = "top", buttonsContainerStyles = {}, containerStyle = {}, onScroll}
    : TabsContainerProps)
{
    const [curTab, setCurTab] = useState(0);

    const handleClick = (key: number) => {
        onChange?.();
        setCurTab(key);
    }

    if (direction === "bottom") {
        return (
            <div
                className={styles.tabContainerBottom}
                style={containerStyle}
            >
                <div className={styles.tabContentWrapper} onScroll={onScroll}>
                    {tabs[curTab].content}
                </div>
                <div
                    className={styles.tabButtonsContainer}
                    style={buttonsContainerStyles}
                >
                    {tabs.map((tab, index) => (
                        <TabButton
                            title={tab.name}
                            isActive={index === curTab}
                            onClick={() => handleClick(index)}
                            key={index}
                        />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div
            className={styles.tabContainer}
            style={containerStyle}
        >
            <div
                className={styles.tabButtonsContainer}
                style={buttonsContainerStyles}
            >
                {tabs.map((tab, index) => (
                    <TabButton
                        title={tab.name}
                        isActive={index === curTab}
                        onClick={() => handleClick(index)}
                        key={index}
                    />
                ))}
            </div>
            <div className={styles.tabContentWrapper} onScroll={onScroll}>
                {tabs[curTab].content}
            </div>
        </div>
    );
}