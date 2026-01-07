import {KpiCardLayout} from "@/features/data-analyst/components/KpiCardLayout";
import {TotalSpentPeriodChart} from "@/features/data-analyst/components/TotalSpentPeriodChart";
import {TotalSpentOnAge} from "@/features/data-analyst/components/TotalSpentOnAge";
import {PieAccountType} from "@/features/data-analyst/components/PieAccountType";
import {TotalSpentOnCate} from "@/features/data-analyst/components/TotalSpentOnCate";

export default function DataAnalyst() {
    return (
        <section id={"data-analyst"} className={"container mb-5"}>
            <hr className="border-2"/>
            <h3 className={"fw-bold my-3"}>Khám phá dữ liệu</h3>
            <hr className="border-2"/>
            <KpiCardLayout/>
            <TotalSpentPeriodChart/>
            <TotalSpentOnAge/>
            <PieAccountType/>
            <TotalSpentOnCate/>
        </section>
    );
}