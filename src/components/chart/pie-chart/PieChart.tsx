"use client";

export interface PieDataItem {
    name: string;
    value: number;
}

export interface ReusablePieChartProps {
    data: PieDataItem[];
    height?: number;
    innerRadius?: number;
    outerRadius?: number;
    colors?: string[];
    valueFormatter?: (value: number) => string;
    labelFormatter?: (value: number) => string;
}

import {useMemo} from "react";
import {
    Cell,
    Legend,
    Pie,
    PieChart,
    PieLabelRenderProps,
    ResponsiveContainer,
    Tooltip
} from "recharts";

const DEFAULT_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function ReusablePieChart({
                                     data,
                                     height = 350,
                                     innerRadius = 60,
                                     outerRadius = 110,
                                     colors = DEFAULT_COLORS,
                                     valueFormatter = (v) => v.toString(),
                                     labelFormatter = valueFormatter,
                                 }: ReusablePieChartProps) {

    const chartData = useMemo(() => {
        if (!Array.isArray(data) || data.length === 0) return [];

        const total = data.reduce((sum, i) => sum + i.value, 0);

        return data.map((item, index) => ({
            ...item,
            percent: total > 0 ? item.value / total : 0,
            fill: colors[index % colors.length],
        }));
    }, [data, colors]);

    if (chartData.length === 0) {
        return <div className="text-center text-muted p-4">Chưa có dữ liệu</div>;
    }

    const renderLabel = ({x, y, cx, value}: PieLabelRenderProps) => {
        return (
            <text
                x={x}
                y={y}
                textAnchor={x > cx ? "start" : "end"}
                dominantBaseline="central"
                fontSize={12}
                fill="#666"
            >
                {labelFormatter(value as number)}
            </text>
        );
    };

    return (
        <div style={{width: "100%", height}}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={innerRadius}
                        outerRadius={outerRadius}
                        paddingAngle={1}
                        dataKey="value"
                        nameKey="name"
                        label={renderLabel}
                    >
                        {chartData.map((item, index) => (
                            <Cell key={index} fill={item.fill}/>
                        ))}
                    </Pie>

                    <Tooltip
                        // formatter={(value) => valueFormatter(value as number)}
                        formatter={(value, name, props) => {
                            const percent = props?.payload?.percent ?? 0;

                            return [
                                `${valueFormatter(value as number)} (${(percent * 100).toFixed(1)}%)`,
                                name
                            ];
                        }}
                    />
                    <Legend/>
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

