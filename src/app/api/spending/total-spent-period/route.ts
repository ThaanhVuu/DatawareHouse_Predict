import {getTotalSpendGroupByMonthOrQuarterService} from "@/libs/spending/spending.service";
import {NextResponse} from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    const monthParam = searchParams.get("month");
    const isMonth = monthParam === "true"; // 👈 CHÍNH XÁC

    console.log("API isMonth:", isMonth);

    try {
        const response =
            await getTotalSpendGroupByMonthOrQuarterService(isMonth);

        return NextResponse.json(response);
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { message: "Failed to fetch spending data" },
            { status: 500 }
        );
    }
}
