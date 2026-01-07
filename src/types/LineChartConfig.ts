export interface LineChartConfig {
    xKey: string;
    yKey: string;
    height?: number;
    yFormatter?: (value: number) => string;
    tooltipFormatter?: (value: number) => string;
    tickMargin?: number;

    // 👇 thêm margin để control layout
    marginLeft?: number;
    marginRight?: number;
    marginTop?: number;
    marginBottom?: number;
}
