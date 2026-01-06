import {NextResponse} from "next/server";
import {getAllModelFeatures, predict} from "@/libs/predict/predict.service";

export async function POST(request: Request) {
    try {
        const { accountKey, month, year } = await request.json();

        const accountKeyValid = Number(accountKey);

        if (Number.isNaN(accountKey)) {
            return NextResponse.json(
                { message: "Invalid accountKey" },
                { status: 400 }
            );
        }

        const features = await getAllModelFeatures(accountKeyValid, Number(month), Number(year));
        const output = predict(features);

        return NextResponse.json(output);
    } catch (error) {
        console.error("PREDICT API ERROR:", error);
        return NextResponse.json(
            { message: "Failed to predict data" },
            { status: 500 }
        );
    }
}
