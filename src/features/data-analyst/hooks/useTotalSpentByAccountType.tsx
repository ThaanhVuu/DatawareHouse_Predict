"use client";

import {useEffect, useState} from "react";
import axios, {AxiosError} from "axios";

export function useTotalSpentByAccountType(year?: string) {
    const [data, setData] = useState<[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
        setLoading(true);
        setError(null);

        try {
            const res = await axios.get<[]>(
                "/api/spending/account-type",
                {
                    params: year ? { year } : {},
                    signal: controller.signal,
                }
            );

            setData(res.data);
        } catch (err) {
            if (axios.isCancel(err)) return;

            const error =
                err instanceof AxiosError
                    ? new Error(err.response?.data?.message || err.message)
                    : new Error("Unknown error");

            setError(error);
        } finally {
            setLoading(false);
        }
    }

    fetchData();

    return () => controller.abort();
}, [year]);

return {data, loading, error};
}
