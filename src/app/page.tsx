import Introduction from "@/features/introduction/Introduction";
import DataAnalyst from "@/features/data-analyst/DataAnalyst";
import Predict from "@/features/predict/Predict";

export default function Home() {
    return(
        <>
            <Introduction/>
            <DataAnalyst/>
            <Predict/>
        </>
    )
}