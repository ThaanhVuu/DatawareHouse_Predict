
"use client"

import {useMemo, useState} from "react";
import {useTotalSpentByAccountType} from "@/features/data-analyst/hooks/useTotalSpentByAccountType";
import {PieDataItem, ReusablePieChart} from "@/components/chart/pie-chart/PieChart";
import {FormatCurrency} from "@/utils/FormatCurrency";

interface TotalSpendOnAgeApiItem {
    value: string;   // tên nhóm tuổi
    number: number;  // tổng chi tiêu
}

export function PieAccountType(){
    const [year, setYear] = useState<string>("");
    const {data} = useTotalSpentByAccountType(year);

    const pieData: PieDataItem[] = useMemo(() => {
        if (!Array.isArray(data)) return [];

        return (data as TotalSpendOnAgeApiItem[]).map(item => ({
            name: item.value,
            value: item.number,
        }));
    }, [data]);

    return(
        <div>
            <div className={"d-flex justify-content-between align-items-center"}>
                <h5 className={"fw-bold"}>
                    Tổng chi tiêu theo loại tài khoản
                </h5>

                <select
                    className="form-select w-auto rounded"
                    value={year}
                    onChange={(e) =>
                        setYear(e.target.value)
                    }
                >
                    <option value="">All</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                </select>
            </div>
            <ReusablePieChart data={pieData}
                              valueFormatter={FormatCurrency}
            />
        </div>
    )
}