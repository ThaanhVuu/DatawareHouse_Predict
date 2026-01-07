import { NextResponse } from "next/server";
import { getSpendingByAgeGroup } from "@/libs/metabase/metabase.service";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get("year") ?? undefined;

    try {
        const response = await getSpendingByAgeGroup(year);
        return NextResponse.json(response.data);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { message: "Failed to fetch spending data" },
            { status: 500 }
        );
    }
}
