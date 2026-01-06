"use client";

import { useState } from "react";
import axios from "axios";

export interface PredictionOutput {
    TOTAL_SPEND: number;
    FREQUENCY: number;
    ENTERTAINMENT: number;
    FOOD: number;
    SHOPPING: number;
}

export function usePredict() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<PredictionOutput | null>(null);

    const predict = async (accountKey: string) => {
        setLoading(true);
        setError(null);

        try {
            const res = await axios.post("/api/predict", {
                accountKey: accountKey,
                month: 11,
                year: 2025
            });

            const data: PredictionOutput = res.data;
            setResult(data);
        } catch (err) {
            console.log(err)
            setResult(null)
            setError("Không thể dự đoán. Vui lòng thử lại.");
        } finally {
            setLoading(false);
        }
    };

    return {
        predict,
        loading,
        error,
        result,
    };
}
