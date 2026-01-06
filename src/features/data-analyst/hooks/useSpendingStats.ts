"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export interface SpendingStats {
    year: number | string;
    totalSpend: number;
    totalTransactions: number;
    uniqueCustomers: number;
    activeMerchants: number;
    aov: number;
}

export function useSpendingStats(year?: string) {
    const [stats, setStats] = useState<SpendingStats | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchStats() {
            setLoading(true);
            setError(null);

            try {
                const res = await axios.get("/api/metabase/get-stats", {
                    params: {year}
                });
                console.log(res)

                if (!cancelled) {
                    setStats(res.data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err as Error);
                    setStats({
                        year: year ?? "",
                        totalSpend: 0,
                        totalTransactions: 0,
                        uniqueCustomers: 0,
                        activeMerchants: 0,
                        aov: 0,
                    });
                }
            } finally {
                if(!cancelled){
                    setLoading(false);
                }
            }
        }

        fetchStats();

        return () => {
            cancelled = true;
        };
    }, [year]);

    return {
        stats,
        loading,
        error,
    };
}
