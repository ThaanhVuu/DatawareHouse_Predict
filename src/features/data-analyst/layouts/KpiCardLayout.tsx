// features/data-analyst/components/KpiCardLayout.tsx
"use client";

import {DollarSign, CreditCard, Users, ShoppingBag, TrendingUp} from "lucide-react";
import {FormatCurrency} from "@/utils/FormatCurrency";
import {useSpendingStats} from "@/features/data-analyst/hooks/useSpendingStats";
import {KpiCard} from "@/components/card/KpiCard";
import {useYearFilter} from "@/features/data-analyst/hooks/useYearFilter";

export default function KpiCardLayout() {
    const {year} = useYearFilter();
    const {stats, loading} = useSpendingStats(year);

    if (loading) {
        return (
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">
                {[...Array(4)].map((_, i) => (
                    <div className="col" key={i}>
                        <div className="card h-100 placeholder-glow">
                            <div className="card-body">
                                <span className="placeholder col-6 mb-3"></span>
                                <span className="placeholder col-8"></span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (!stats) return null;

    return (
        <div>
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-2 g-3 mb-3">
                <div className={"col"}>
                    <KpiCard
                        label="Tổng chi tiêu"
                        value={FormatCurrency(stats.totalSpend)}
                        icon={<DollarSign size={20}/>}
                        color="success"
                        size={"lg"}
                        variant={"default"}
                        bootClass={"shadow-lg"}
                    />
                </div>

                <div className={"col"}>
                    <KpiCard
                        label="Giá trị trung bình mỗi giao dịch"
                        value={FormatCurrency(stats.aov)}
                        icon={<TrendingUp size={20}/>}
                        color="danger"
                        size={"lg"}
                        variant={"default"}
                        bootClass={"shadow-lg"}
                    />
                </div>
            </div>
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
                <div>
                    <KpiCard
                        label="Số giao dịch"
                        value={stats.totalTransactions}
                        icon={<CreditCard size={20}/>}
                        color="primary"
                        size={"lg"}
                        variant={"default"}
                        bootClass={"shadow-lg"}
                    />
                </div>

                <div className={"col"}>
                    <KpiCard
                        label="Khách hàng"
                        value={stats.uniqueCustomers}
                        icon={<Users size={20}/>}
                        color="info"
                        size={"lg"}
                        variant={"default"}
                        bootClass={"shadow-lg"}
                    />
                </div>

                <div className={"col"}>
                    <KpiCard
                        label="Merchant hoạt động"
                        value={stats.activeMerchants}
                        icon={<ShoppingBag size={20}/>}
                        color="warning"
                        size={"lg"}
                        variant={"default"}
                        bootClass={"shadow-lg"}
                    />
                </div>
            </div>
        </div>
    );
}
