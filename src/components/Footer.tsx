import React from 'react';
import './css/Footer.css'; // Chỉ giữ lại một chút CSS tùy chỉnh cho hiệu ứng hover

export default function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-4" id={"footer"}>
            <div className="container text-md-start">

                {/* Phần nội dung chính (Grid System) */}
                <div className="row text-md-start">

                    {/* Cột 1: Thông tin dự án (Chiếm 4/12 phần) */}
                    <div className="col-md-12 col-lg-4 mb-4">
                        <h5 className="text-uppercase fw-bold text-primary mb-3">
                            [Tên Dự Án]
                        </h5>
                        <p className="text-white-50">
                            Nền tảng Kho dữ liệu (Data Warehouse) toàn diện, chuyển đổi dữ liệu thô thành insights giá trị, hỗ trợ ra quyết định chiến lược.
                        </p>
                    </div>

                    {/* Cột 2: Điều hướng (Chiếm 2/12 phần) */}
                    <div className="col-md-4 col-lg-2 col-xl-2 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 border-bottom border-secondary pb-2 d-inline-block">
                            Điều hướng
                        </h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="#home" className="footer-link text-white-50 text-decoration-none">Trang chủ</a>
                            </li>
                            <li className="mb-2">
                                <a href="#about" className="footer-link text-white-50 text-decoration-none">Giới thiệu</a>
                            </li>
                            <li className="mb-2">
                                <a href="#features" className="footer-link text-white-50 text-decoration-none">Tính năng</a>
                            </li>
                            <li className="mb-2">
                                <a href="#dashboard" className="footer-link text-white-50 text-decoration-none">Dashboard</a>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 3: Công nghệ (Chiếm 3/12 phần) */}
                    <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 border-bottom border-secondary pb-2 d-inline-block">
                            Công nghệ
                        </h6>
                        <ul className="list-unstyled text-white-50">
                            <li className="mb-2">Java Spring Boot</li>
                            <li className="mb-2">ETL & Data Processing</li>
                            <li className="mb-2">Snowflake Schema</li>
                            <li className="mb-2">OLAP Analysis</li>
                        </ul>
                    </div>

                    {/* Cột 4: Liên hệ (Chiếm 3/12 phần) */}
                    <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 border-bottom border-secondary pb-2 d-inline-block">
                            Liên hệ
                        </h6>
                        <ul className="list-unstyled text-white-50">
                            <li className="mb-2">
                                <i className="fas fa-envelope me-2"></i>contact@project.com
                            </li>
                            <li className="mb-2">
                                <i className="fab fa-github me-2"></i>
                                <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-white-50 text-decoration-none footer-link">
                                    github.com/project
                                </a>
                            </li>
                            <li className="mb-2">
                                <i className="fas fa-university me-2"></i>Đại học Công Nghệ
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Đường kẻ ngang */}
                <hr className="mb-4 border-secondary" />

                {/* Phần dưới cùng */}
                <div className="row align-items-center">
                    <div className="col-md-7 col-lg-8">
                        <p className="text-md-start mb-0 text-white-50 small">
                            © {new Date().getFullYear()} <strong>[Tên Dự Án]</strong>. All rights reserved.
                        </p>
                    </div>
                    <div className="col-md-5 col-lg-4">
                        <p className="text-md-end mb-0 fst-italic text-secondary small">
                            “Turning data into insight.”
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}