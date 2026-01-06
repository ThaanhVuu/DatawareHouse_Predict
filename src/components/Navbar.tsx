'use client'

import Link from "next/link";
import {usePathname} from "next/navigation";
import React, {ReactNode, useEffect, useState} from "react";

export interface NavItem {
    label: string;
    href: string;
}

interface NavbarProps {
    items: NavItem[];
    logo: ReactNode
}

export default function Navbar({items, logo}: NavbarProps) {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            style={{
                transition: "all 0.8s ease-in-out",
                backgroundColor: scrolled
                    ? ``
                    : "transparent",

                backdropFilter: scrolled ? "blur(10px)" : "none",

                // Border cũng dùng biến hệ thống để tự đổi màu (xám nhạt hoặc xám đậm)
                borderBottom: scrolled
                    ? "1px solid transparent"
                    : "1px solid transparent"
            }}
            // Logic Class:
            // 1. navbar-dark: Khi chưa scroll (nền trong suốt), ta ép chữ màu trắng (vì thường hero banner màu tối).
            // 2. Khi đã scroll: Bỏ 'navbar-dark', để Bootstrap tự quyết định màu chữ theo theme hệ thống.
            className={`navbar navbar-expand-lg fixed-top ${
                !scrolled ? '' : ''
            } ${scrolled ? 'shadow-sm py-2' : 'py-3'}`}
        >
            <div className="container">
                {logo}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                    style={{ border: 'none', boxShadow: 'none' }}
                >
                    {/* Icon này sẽ tự đổi màu nhờ vào class navbar-dark logic ở trên */}
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav me-auto ms-lg-5 mb-2 mb-lg-0 text-center">
                        {items.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <li className="nav-item" key={item.href}>
                                    <Link
                                        href={item.href}
                                        // ✅ SỬA LINK COLOR:
                                        // Dùng 'nav-link' chuẩn của Bootstrap để nó tự đổi màu theo theme.
                                        // Khi ở đầu trang (!scrolled), class 'navbar-dark' ở thẻ cha sẽ ép nó thành màu trắng.
                                        className={`nav-link px-3 ${
                                            isActive ? "active fw-bold" : ""
                                        }`}
                                        aria-current={isActive ? "page" : undefined}
                                        style={{ transition: "color 0.3s" }}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </nav>
    );
}