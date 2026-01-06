import Link from "next/link";
import Image from "next/image";

export default function Introduction() {
    return (
        // 1. py-4: Giảm padding trên mobile cho đỡ tốn diện tích
        //    py-lg-5: Tăng padding trên máy tính cho thoáng
        <section className="container py-lg-5" id={"introduction"}>
            <div className="row flex-lg-row-reverse align-items-center g-4 py-4">
                {/* Cột Ảnh: Thêm mx-auto để đảm bảo ảnh luôn ở giữa trên mobile */}
                <div className="col-10 col-sm-8 col-lg-6 mx-auto">
                    <Image
                        src="https://getbootstrap.com/docs/5.3/examples/heroes/bootstrap-themes.png"
                        className="d-block mx-lg-auto img-fluid rounded shadow"
                        alt="Introduction Preview"
                        width="700"
                        height="500"
                        loading="lazy"
                    />
                </div>

                {/* Cột Nội dung:
                  - text-center: Căn giữa chữ trên Mobile
                  - text-lg-start: Căn trái chữ trên Máy tính (Large screen)
              */}
                <div className="col-lg-6 text-center text-lg-start">
                    <h1 className="display-5 fw-bold lh-1 mb-3">
                        Hệ Thống Data Warehouse <br className="d-none d-lg-block"/>
                        & Báo Cáo Thông Minh
                    </h1>
                    <p className="lead text-muted mb-4">
                        Giải pháp toàn diện giúp thu thập, chuẩn hóa và trực quan hóa dữ liệu doanh nghiệp.
                        Tích hợp sức mạnh của <strong>Metabase</strong> để mang lại các báo cáo thời gian thực.
                    </p>

                    {/* Khu vực Nút bấm:
                      - d-grid: Xếp nút chồng lên nhau (full width) trên điện thoại bé xíu
                      - d-sm-flex: Xếp nút nằm ngang trên màn hình to hơn chút
                      - justify-content-center: Căn giữa nút trên Mobile
                      - justify-content-lg-start: Căn trái nút trên Máy tính
                  */}
                    <div className="d-grid gap-2 d-sm-flex justify-content-sm-center justify-content-lg-start">
                        <Link href="/public#data-overview" className="btn btn-primary btn-lg border rounded-1 px-5gap-3">
                            Khám Phá
                        </Link>
                        <Link href="/about" className="btn btn-outline-primary btn-lg px-2 rounded-1">
                            Tìm Hiểu Thêm
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}