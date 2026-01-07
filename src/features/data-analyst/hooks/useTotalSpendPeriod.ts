import axios, {AxiosError} from "axios";
import {useEffect, useState} from "react";
import {SpendByPeriod} from "@/types/SpendByPeriod";

export function useTotalSpendPeriod(month: boolean) {
    const [data, setData] = useState<SpendByPeriod[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchData(currentMonth: boolean) {
            setLoading(true);
            setError(null);

            try {
                const res = await axios.get<SpendByPeriod[]>(
                    "/api/spending/total-spent-period",
                    {
                        params: { month: currentMonth },
                        signal: controller.signal,
                    }
                );

                setData(res.data);
            } catch (err) {
                if (axios.isCancel(err)) return;

                const error =
                    err instanceof AxiosError
                        ? new Error(err.message)
                        : new Error("Unknown error");

                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchData(month);

        return () => {
            controller.abort();
        };
    }, [month]);

    return { data, loading, error };
}
