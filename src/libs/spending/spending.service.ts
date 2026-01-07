import "server-only";
import {
    getDashboardStats,
    getTotalSpendGroupByMonthOrQuarter, sumTotalSpentOnAccountType,
    sumTotalSpentOnAgeGrRp, sumTotalSpentOnMerchantCategory
} from "@/libs/spending/spending.repo";
import {SpendByPeriod} from "@/types/SpendByPeriod";

export function getSpendingStats(year?: string) {
    return getDashboardStats(Number(year));
}

export async function getTotalSpendGroupByMonthOrQuarterService(month: boolean): Promise<SpendByPeriod[]>{
    return await getTotalSpendGroupByMonthOrQuarter(month);
}

export async function sumTotalSpentOnAgeGr(year?: string){
    const selectedYear = Number(year);
    return await sumTotalSpentOnAgeGrRp(selectedYear);
}

export async function getTypeSpent(year? : string){
    return await sumTotalSpentOnAccountType(Number(year));
}
// export function getFeatures(accountKey?: string) {
//     return spendingHttp.get("/features", {
//         params: { accountKey },
//     });
// }

export async function sumTotalSpentOnMerchantCategoryService(year?: number){
    return await sumTotalSpentOnMerchantCategory(year);
}