import "server-only";
import { metabaseHttp } from "./http";
import { getMetabaseToken } from "./auth";

type MetabaseTarget = | ["variable", ["template-tag", string]];

interface MetabaseParameter {
    type: string;
    target: MetabaseTarget;
    value: string;
}

export async function getSpendingByAgeGroup(year?: string) {
    const token = await getMetabaseToken();

    const parameters: MetabaseParameter[] = [];

    if (year) {
        parameters.push({
            type: "category",
            target: ["variable", ["template-tag", "year"]],
            value: year,
        });
    }

    return metabaseHttp.post(
        "/api/card/41/query/json",
        { parameters },
        {
            headers: {
                "X-Metabase-Session": token,
            },
        }
    );
}
