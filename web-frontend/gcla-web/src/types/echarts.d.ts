declare module 'echarts' {
    export function init(dom: HTMLElement): ECharts;

    export interface ECharts {
        setOption(option: ChartOption): void;
        resize(): void;
        dispose(): void;
        on(type: string, listener: (...args: never[]) => void): void;
    }
}
