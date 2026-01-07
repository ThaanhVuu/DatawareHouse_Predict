import { NextResponse } from "next/server";
import {sumTotalSpentOnMerchantCategoryService } from "@/libs/spending/spending.service";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const yearParam = searchParams.get("year");
    const year = yearParam ? Number(yearParam) : undefined;

    try {
        const data = await sumTotalSpentOnMerchantCategoryService(year);
        return NextResponse.json(data);
    } catch (error) {
        console.error("GET /api/spending/total-spent-on-category error:", error);
        return NextResponse.json(
            { message: "Failed to fetch spending data" },
            { status: 500 }
        );
    }
}
