import {sumTotalSpentOnAgeGr} from "@/libs/spending/spending.service";
import {NextResponse} from "next/server";

export async function GET(req: Request){
    const {searchParams} = new URL(req.url);
    const year = searchParams.get("year") ?? undefined;
    try {
        const res = await sumTotalSpentOnAgeGr(year);
        console.log(res)
        return NextResponse.json(res);
    }catch (error){
        console.error(error);
        return NextResponse.json(
            { message: "Failed to fetch spending data" },
            { status: 500 }
        );
    }
}