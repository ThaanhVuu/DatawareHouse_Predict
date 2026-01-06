import PredictTotalSpendComponent from "@/features/predict/components/PredictTotalSpendComponent";

export default function Predict() {
    return (
        <section id={"section"} className={"container mb-5"}>
            <hr className=" border-2"/>
            <h3 className={"fw-bold my-3"}>Khai phá dữ liệu</h3>
            <hr className=" border-2"/>
            <h4 className={"fw-bold my-4"}>Dự báo tổng mức chi tiêu cá nhân tháng tiếp theo</h4>
            <PredictTotalSpendComponent/>
        </section>
    )
}