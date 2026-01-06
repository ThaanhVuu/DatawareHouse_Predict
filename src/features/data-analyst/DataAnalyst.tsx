import KpiCardLayout from "@/features/data-analyst/layouts/KpiCardLayout";

export default function DataAnalyst() {
    return (
        <section id={"data-analyst"} className={"container mb-5"}>
            <hr className="border-2"/>
            <h3 className={"fw-bold my-3"}>Khám phá dữ liệu</h3>
            <hr className="border-2"/>
            <KpiCardLayout/>
            <h4 className={"fw-bold my-4"}>Biểu đồ xu hướng</h4>
        </section>
    );
}