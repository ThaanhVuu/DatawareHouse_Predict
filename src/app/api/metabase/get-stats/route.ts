import "server-only";
import { NextResponse } from "next/server";
import { getSpendingStats } from "@/libs/spending/spending.service";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const year = searchParams.get("year") ?? undefined;

    try {
        const data = await getSpendingStats(year);
        return NextResponse.json(data);
    } catch (error) {
        console.error("GET /api/spending failed:", error);
        return NextResponse.json(
            { message: "Failed to fetch spending statistics" },
            { status: 500 }
        );
    }
}
