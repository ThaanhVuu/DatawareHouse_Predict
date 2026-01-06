import "server-only";
import {getDashboardStats} from "@/libs/spending/spending.repo";

export function getSpendingStats(year?: string) {
    return getDashboardStats(Number(year));
}

// export function getFeatures(accountKey?: string) {
//     return spendingHttp.get("/features", {
//         params: { accountKey },
//     });
// }