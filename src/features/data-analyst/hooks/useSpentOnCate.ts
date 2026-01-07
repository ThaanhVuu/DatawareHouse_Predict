"use client"
import {useEffect, useState} from "react";
import axios, {AxiosError} from "axios";

export function useSpentOnCate(year: string | undefined) {
    const [data, setData] = useState<[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async (year: string | undefined, controller: AbortController) => {
        try {
            setLoading(true);
            setError(null);

            const res = await axios.get(`/api/spending/total-spent-on-category`, {
                params: year ? { year } : {},
                signal: controller.signal
            });
            setData(res.data);
            return res.data;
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

    useEffect(() => {
        const controller = new AbortController();
        fetchData(year, controller).then(r => r);
        return () => {
            controller.abort();
        }
    }, [year]);

    return {data, loading, error};
}