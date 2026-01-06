"use client"
import {usePredict} from "@/features/predict/hooks/usePredict";
import {KpiCard} from "@/components/card/KpiCard";
import {FormatCurrency} from "@/utils/FormatCurrency";
import {FormEvent, useState} from "react";
import {ChartLine, DollarSign, Gamepad, Hamburger, ShoppingBag} from "lucide-react";

export default function PredictTotalSpendComponent() {
    const [accountKey, setAccountKey] = useState("");
    const {predict, loading, error, result} = usePredict();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!accountKey) return;
        await predict(accountKey);
    };

    return (
        <div>
            <p className="text-muted">
                Hệ thống <strong>ước lượng tổng số tiền có thể chi tiêu
                trong tháng tới</strong> dựa trên thói quen chi tiêu trước đây.
                Kết quả dự báo mang tính tham khảo, hỗ trợ
                trong việc quản lý và lập kế hoạch tài chính.
            </p>
            <h5 className="fw-semibold mt-4">
                Dự đoán
            </h5>

            <form className="row g-3" onSubmit={handleSubmit}>
                <div className="col-auto">
                    <label htmlFor="inputPassword2" className="visually-hidden">Mã số tài khoản</label>
                    <input type="input" className="form-control rounded" placeholder="Mã số tài khoản"
                           value={accountKey} onChange={(e) => setAccountKey(e.target.value)}/>
                </div>
                <div className="col-auto">
                    <button type={"submit"} disabled={loading} className="btn btn-primary rounded mb-3">
                        {loading ? "Đang dự đoán..." : "Dự đoán"}
                    </button>
                </div>
            </form>

            {/* Hiển thị lỗi nếu có */}
            {error && (
                <p className="text-danger mt-3">{error}</p>
            )}

            {/* CARD KẾT QUẢ – CHỈ HIỆN KHI CÓ DỮ LIỆU */}
            {result && (
                <div>
                    <h6>Dự đoán chi tiêu cho tháng tiếp theo:</h6>
                    <div className={"row row-cols-1 row-cols-md-2 row-cols-xl-2 g-3 mb-3"}>
                        <div className={"col"}>
                            <KpiCard
                                label={"Tổng chi tiêu:"}
                                value={FormatCurrency(result.TOTAL_SPEND)}
                                color="success"
                                size={"lg"}
                                variant={"default"}
                                bootClass={"shadow-lg"}
                                icon={<DollarSign size={20}/>}
                            />
                        </div>
                        <div className={"col"}>
                            <KpiCard
                                label={"Tần suất giao dịch:"}
                                icon={<ChartLine size={20}/>}
                                value={result.FREQUENCY.toFixed(2)}
                                color="warning"
                                size={"lg"}
                                variant={"default"}
                                bootClass={"shadow-lg"}
                            />
                        </div>
                    </div>
                    <div className={"row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3"}>
                        <div className={"col"}>
                            <KpiCard
                                label={"Giải trí:"}
                                value={FormatCurrency(result.ENTERTAINMENT)}
                                color="danger"
                                icon={<Gamepad size={20}/>}
                                size={"lg"}
                                variant={"default"}
                                bootClass={"shadow-lg"}
                            />
                        </div>
                        <div className={"col"}>
                            <KpiCard
                                label={"Ăn uống:"}
                                value={FormatCurrency(result.FOOD)}
                                color="success"
                                size={"lg"}
                                variant={"default"}
                                bootClass={"shadow-lg"}
                                icon={<Hamburger size={20}/>}
                            />

                        </div>
                        <div className={"col"}>
                            <KpiCard
                                label={"Mua sắm:"}
                                value={FormatCurrency(result.SHOPPING)}
                                color="success"
                                size={"lg"}
                                variant={"default"}
                                bootClass={"shadow-lg"}
                                icon={<ShoppingBag size={20}/>}
                            />

                        </div>
                    </div>
                    <i className="text-muted mt-4 fs-6">
                        Dự báo này không phải là cam kết chính xác tuyệt đối, nhưng thể hiện tổng quan về xu hướng chi tiêu sắp
                        tới để đưa ra
                        quyết định tài chính phù hợp hơn.
                    </i>
                </div>
            )}

            <h5 className="fw-semibold mt-4">
                Cách hệ thống đưa ra dự báo
            </h5>

            <p className="text-muted mb-2">
                Hệ thống sử dụng mô hình hồi quy tuyến tính để phân tích mối liên hệ
                giữa chi tiêu trong quá khứ và xu hướng hiện tại, từ đó ước lượng
                mức chi tiêu của tháng tiếp theo.
            </p>

            <details className="mt-3">
                <summary className="text-muted small">
                    Xem chi tiết cách hệ thống tạo dự báo
                </summary>
                <p className="text-muted small mt-2">
                    {`Chi tiêu tháng tới =
  w₀
+ w₁ × Chi tiêu tháng trước
+ w₂ × Chi tiêu 2 tháng trước
+ w₃ × Chi tiêu 3 tháng trước
+ w₄ × Chi tiêu 6 tháng trước
+ w₅ × Chi tiêu 12 tháng trước
+ w₆ × Trung bình 6 tháng
+ w₇ × Tốc độ thay đổi chi tiêu
+ w₈ × Xu hướng dài hạn`}
                </p>
            </details>

            <h5 className="fw-semibold mt-4">
                Các yếu tố được sử dụng trong việc dự đoán
            </h5>

            <pre className="bg-light p-3 rounded small">
{`Chi tiêu của 3 tháng gần nhất: Phản ánh thói quen chi tiêu gần nhất
Chi tiêu của 6 và 12 tháng gần đây: Giúp hệ thống nhận diện tính ổn định và chu kỳ chi tiêu 
Trung bình 6 tháng: Đại diện cho mức chi tiêu phổ biến trong thời gian gần đây
Tốc độ thay đổi chi tiêu: Cho biết chi tiêu đang tăng hay giảm so với trước
Xu hướng dài hạn: Phản ánh sự thay đổi chi tiêu theo thời gian dài`}
            </pre>
        </div>
    );
}