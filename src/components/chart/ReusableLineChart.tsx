"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { LineChartConfig } from "@/types/LineChartConfig";

interface ReusableLineChartProps<T> {
    data: T[];
    config: LineChartConfig;
}

export function ReusableLineChart<T>({
                                         data,
                                         config,
                                     }: ReusableLineChartProps<T>) {
    const {
        xKey,
        yKey,
        height = 350,
        yFormatter,
        tooltipFormatter,
        tickMargin = 8,
        marginLeft = 80,   // 👈 default an toàn
        marginRight = 20,
        marginTop = 20,
        marginBottom = 20,
    } = config;

    return (
        <ResponsiveContainer width="100%" height={height}>
            <LineChart
                data={data}
                margin={{
                    top: marginTop,
                    right: marginRight,
                    left: marginLeft,
                    bottom: marginBottom,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey={xKey} />

                <YAxis
                    tickFormatter={yFormatter}
                    tickMargin={tickMargin}
                />

                <Tooltip
                    formatter={(value: number | undefined) =>
                        tooltipFormatter && value !== undefined
                            ? tooltipFormatter(value)
                            : value
                    }
                />

                <Line
                    type="monotone"
                    dataKey={yKey}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
