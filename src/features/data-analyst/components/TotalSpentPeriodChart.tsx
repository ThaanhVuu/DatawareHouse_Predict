"use client";

import { LineChartConfig } from "@/types/LineChartConfig";
import { useTotalSpendPeriod } from "@/features/data-analyst/hooks/useTotalSpendPeriod";
import { ReusableLineChart } from "@/components/chart/ReusableLineChart";
import { useState } from "react";

interface ChartData {
    timeLabel: string;
    totalSpend: number;
}

export function TotalSpentPeriodChart() {
    const [period, setPeriod] = useState<"month" | "quarter">("month");

    const { data } = useTotalSpendPeriod(period === "month");

    const chartData: ChartData[] = data.map(item => ({
        timeLabel: `${item.year}-${item.period.toString().padStart(2, "0")}`,
        totalSpend: item.totalSpend,
    }));

    const config: LineChartConfig = {
        xKey: "timeLabel",
        yKey: "totalSpend",
        height: 360,
        tickMargin: 10,
        marginLeft: 100,
        marginRight: 100,
        yFormatter: (value: number) =>
            new Intl.NumberFormat("vi-VN").format(value),
        tooltipFormatter: (value: number) =>
            new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
                maximumFractionDigits: 0,
            }).format(value),
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center my-5">
                <h5 className="fw-bold">
                    Tổng chi tiêu theo tháng/quý
                </h5>

                <select
                    className="form-select w-auto rounded"
                    value={period}
                    onChange={(e) =>
                        setPeriod(e.target.value as "month" | "quarter")
                    }
                >
                    <option value="month">Theo tháng</option>
                    <option value="quarter">Theo quý</option>
                </select>
            </div>

            <ReusableLineChart
                data={chartData}
                config={config}
            />
        </div>
    );
}
