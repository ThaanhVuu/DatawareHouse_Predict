export interface SpendByPeriod {
    year: number;
    period: number;      // month hoặc quarter
    label: string;       // "Tháng 1" | "Q1"
    totalSpend: number;
}
