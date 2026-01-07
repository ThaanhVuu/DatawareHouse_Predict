"use client"
import { useState } from "react";

export function useYearFilter(defaultYear = "") {
    const [year, setYear] = useState(defaultYear);

    return {
        year,
        setYear,
    };
}
