import { NextResponse } from "next/server";
import { getTypeSpent } from "@/libs/spending/spending.service";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const year = searchParams.get("year") ?? undefined;

    try {
        const data = await getTypeSpent(year);
        return NextResponse.json(data);
    } catch (error) {
        console.error("GET /api/spending/account-type error:", error);

        return NextResponse.json(
            { message: "Failed to fetch spending data" },
            { status: 500 }
        );
    }
}
