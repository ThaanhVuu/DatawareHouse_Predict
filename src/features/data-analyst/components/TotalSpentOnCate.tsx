"use client"
import {useTotalSpendOnAge} from "@/features/data-analyst/hooks/useTotalSpendOnAge";
import {useYearFilter} from "@/features/data-analyst/hooks/useYearFilter";
import {JSX, useMemo, useState} from "react";
import {FormatCurrency} from "@/utils/FormatCurrency";
import {useSpentOnCate} from "@/features/data-analyst/hooks/useSpentOnCate";
import {MapTreeItem, ReusableMapTree} from "@/components/chart/ReusableMapTree";

interface TotalSpendOnCate {
    value: string;   // tên nhóm tuổi
    number: number;  // tổng chi tiêu
}


export function TotalSpentOnCate(): JSX.Element {
    const [year, setYear] = useState<string>("")
    const {data} = useSpentOnCate(year);
    const mapData: MapTreeItem[] = useMemo(() => {
        if (!Array.isArray(data)) return [];

        return (data as TotalSpendOnCate[]).map(item => ({
            value: item.value,     // string
            number: item.number,   // number
        }));
    }, [data]);

    return (
        <div>
            <div className={"d-flex justify-content-between align-items-center"}>
                <h5 className={"fw-bold"}>
                    Tổng chi tiêu theo nhóm tuổi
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
            <ReusableMapTree data={mapData}
                              valueFormatter={FormatCurrency}
            />
        </div>
    )
}