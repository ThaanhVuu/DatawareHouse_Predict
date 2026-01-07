import "server-only";
import sql from "mssql";
import {getMssqlPool} from "../mssql/mssql";
import {DashboardStats} from "@/types/DashboardStats";
import {LinearModelInput} from "@/types/InputModelPredictTotalSpend";
import {SpendByPeriod} from "@/types/SpendByPeriod";

export async function getDashboardStats(year?: number): Promise<DashboardStats | null> {
    const pool = await getMssqlPool();

    let whereClause = "";
    const request = pool.request();

    if (year) {
        // Date_Key dạng YYYYMMDDHH
        const startDateKey = year * 1000000 + 10100;
        const endDateKey = year * 1000000 + 123123;

        whereClause = `
            WHERE Date_Key BETWEEN @startDateKey AND @endDateKey
        `;

        request
            .input("startDateKey", sql.Int, startDateKey)
            .input("endDateKey", sql.Int, endDateKey);
    }

    const query = `
        SELECT SUM(Amount_Spent)            AS Total_Spend,
               SUM(Transaction_Count)       AS Total_Transactions,
               COUNT(DISTINCT Customer_Key) AS Unique_Customers,
               COUNT(DISTINCT Merchant_Key) AS Active_Merchants
        FROM Fact_Spending ${whereClause}
    `;

    const result = await request.query(query);
    const row = result.recordset[0];

    if (!row) return null;

    const totalSpend = Number(row.Total_Spend ?? 0);
    const totalTransactions = Number(row.Total_Transactions ?? 0);
    const aov =
        totalTransactions > 0
            ? totalSpend / totalTransactions
            : 0;

    return {
        year: year ?? "All",
        totalSpend,
        totalTransactions,
        uniqueCustomers: Number(row.Unique_Customers ?? 0),
        activeMerchants: Number(row.Active_Merchants ?? 0),
        aov,
    };
}

export async function getFeatureFromTable(
    tableName: string,
    accountKey: number,
    month: number,
    year: number
): Promise<LinearModelInput> {
    const pool = await getMssqlPool();

    // Xác định prefix dựa trên tên bảng
    let prefix = '';
    if (tableName.includes('Y1_Total_Spend')) {
        prefix = 'Total_Monthly_Spend';
    } else if (tableName.includes('Y2_Frequency')) {
        prefix = 'Frequency_Total';
    } else if (tableName.includes('Y3_Entertainment')) {
        prefix = 'Amount_Entertainment';
    } else if (tableName.includes('Y4_Food')) {
        prefix = 'Amount_Food';
    } else if (tableName.includes('Y5_Shopping')) {
        prefix = 'Amount_Shopping';
    } else {
        throw new Error(`Unknown table name: ${tableName}`);
    }

    const result = await pool.request()
        .input("accountKey", sql.Int, accountKey)
        .input("month", sql.Int, month)
        .input("year", sql.Int, year)
        .query(`
            SELECT ${prefix}_Lag_1M  AS lag1M,
                   ${prefix}_Lag_2M  AS lag2M,
                   ${prefix}_Lag_3M  AS lag3M,
                   ${prefix}_Lag_6M  AS lag6M,
                   ${prefix}_Lag_12M AS lag12M,
                   ${prefix}_MA6     AS ma6,
                   ${prefix}_Growth  AS growth,
                   ${prefix}_Trend   AS trend
            FROM ${tableName}
            WHERE Account_Key = @accountKey
                      AND Month = @month
                      AND Year = @year
        `);

    const row = result.recordset[0];
    if (!row) {
        throw new Error(
            `No feature data in ${tableName} for accountKey=${accountKey}, month=${month}, year=${year}`
        );
    }

    return {
        lag1M: Number(row.lag1M ?? 0),
        lag2M: Number(row.lag2M ?? 0),
        lag3M: Number(row.lag3M ?? 0),
        lag6M: Number(row.lag6M ?? 0),
        lag12M: Number(row.lag12M ?? 0),
        ma6: Number(row.ma6 ?? 0),
        growth: Number(row.growth ?? 0),
        trend: Number(row.trend ?? 0),
    };
}

export async function getTotalSpendGroupByMonthOrQuarter(month: boolean): Promise<SpendByPeriod[]> {
    const pool = await getMssqlPool();

    const query: string = month
        ? "SELECT\n" +
        "    d.[Year],\n" +
        "    d.[Month] AS Period,\n" +
        "    d.[Month_Name] AS Label,\n" +
        "    SUM(f.Amount_Spent) AS Total_Amount_Spent\n" +
        "FROM Fact_Spending f\n" +
        "JOIN Dim_Date d\n" +
        "    ON f.Date_Key = d.Date_Key\n" +
        "GROUP BY\n" +
        "    d.[Year],\n" +
        "    d.[Month],\n" +
        "    d.[Month_Name]\n" +
        "ORDER BY\n" +
        "    d.[Year],\n" +
        "    d.[Month];\n"
        : "SELECT\n" +
        "    d.[Year],\n" +
        "    d.[Quarter] AS Period,\n" +
        "    SUM(f.Amount_Spent) AS Total_Amount_Spent\n" +
        "FROM Fact_Spending f\n" +
        "JOIN Dim_Date d\n" +
        "    ON f.Date_Key = d.Date_Key\n" +
        "GROUP BY\n" +
        "    d.[Year],\n" +
        "    d.[Quarter]\n" +
        "ORDER BY\n" +
        "    d.[Year],\n" +
        "    d.[Quarter];";


    const result = await pool.request().query(`${query}`);

    const row = result.recordset[0];

    if (!row) {
        throw new Error(
            `No data`
        );
    }

    return result.recordset.map(row => ({
        year: row.Year,
        period: row.Period,
        label: row.Label,
        totalSpend: Number(row.Total_Amount_Spent),
    }))
}

export async function sumTotalSpentOnAgeGrRp(year?: number) {
    const pool = await getMssqlPool();
    const request = pool.request();

    // bind param an toàn
    request.input("year", sql.Int, year ?? null);

    const query = `
        SELECT
            "Dim_Customer__via__Customer_Key"."Age_Group"
                                                      AS "value",
            SUM("dbo"."Fact_Spending"."Amount_Spent") AS "number"
        FROM "dbo"."Fact_Spending"
                 LEFT JOIN (
            SELECT
                "dbo"."Dim_Date"."Date_Key"    AS "Date_Key",
                "dbo"."Dim_Date"."Full_Date"   AS "Full_Date",
                "dbo"."Dim_Date"."Day_Of_Week" AS "Day_Of_Week",
                "dbo"."Dim_Date"."Day_Name"    AS "Day_Name",
                "dbo"."Dim_Date"."Is_Weekend"  AS "Is_Weekend",
                "dbo"."Dim_Date"."Month"       AS "Month",
                "dbo"."Dim_Date"."Month_Name"  AS "Month_Name",
                "dbo"."Dim_Date"."Quarter"     AS "Quarter",
                "dbo"."Dim_Date"."Year"        AS "Year",
                "dbo"."Dim_Date"."Hour_Of_Day" AS "Hour_Of_Day"
            FROM "dbo"."Dim_Date"
        ) AS "Dim Date - Date Key"
                           ON "dbo"."Fact_Spending"."Date_Key" =
                              "Dim Date - Date Key"."Date_Key"
                 LEFT JOIN "dbo"."Dim_Customer"
            AS "Dim_Customer__via__Customer_Key"
                           ON "dbo"."Fact_Spending"."Customer_Key" =
                              "Dim_Customer__via__Customer_Key"."Customer_Key"
        WHERE (@year IS NULL OR "Dim Date - Date Key"."Year" = @year)
        GROUP BY "Dim_Customer__via__Customer_Key"."Age_Group"
        ORDER BY "Dim_Customer__via__Customer_Key"."Age_Group" ASC
    `;

    const result = await request.query(query);
    return result.recordset;
}


export async function sumTotalSpentOnAccountType(year?: number) {
    const pool = await getMssqlPool();
    const request = pool.request();

    // bind param an toàn
    request.input("year", sql.Int, year ?? null);

    const query = `
        SELECT
            "Dim_Account__via__Account_Key"."Account_Type" AS "value",
            SUM("dbo"."Fact_Spending"."Amount_Spent")     AS "number"
        FROM "dbo"."Fact_Spending"
        LEFT JOIN "dbo"."Dim_Account"
            AS "Dim_Account__via__Account_Key"
               ON "dbo"."Fact_Spending"."Account_Key" =
                  "Dim_Account__via__Account_Key"."Account_Key"
        LEFT JOIN "dbo"."Dim_Date"
            AS "Dim_Date__via__Date_Key"
               ON "dbo"."Fact_Spending"."Date_Key" =
                  "Dim_Date__via__Date_Key"."Date_Key"
        WHERE (@year IS NULL OR "Dim_Date__via__Date_Key"."Year" = @year)
        GROUP BY "Dim_Account__via__Account_Key"."Account_Type"
        ORDER BY "Dim_Account__via__Account_Key"."Account_Type" ASC
    `;

    const result = await request.query(query);
    return result.recordset;
}

export async function sumTotalSpentOnMerchantCategory(year?: number) {
    const pool = await getMssqlPool();
    const request = pool.request();

    // bind param an toàn
    request.input("year", sql.Int, year ?? null);

    const query = `
        SELECT
            "Dim_Merchant__via__Merchant_Key"."Category" AS "value",
            SUM("dbo"."Fact_Spending"."Amount_Spent")   AS "number"
        FROM "dbo"."Fact_Spending"
        LEFT JOIN "dbo"."Dim_Merchant"
            AS "Dim_Merchant__via__Merchant_Key"
               ON "dbo"."Fact_Spending"."Merchant_Key" =
                  "Dim_Merchant__via__Merchant_Key"."Merchant_Key"
        LEFT JOIN "dbo"."Dim_Date"
            AS "Dim_Date__via__Date_Key"
               ON "dbo"."Fact_Spending"."Date_Key" =
                  "Dim_Date__via__Date_Key"."Date_Key"
        WHERE (@year IS NULL OR "Dim_Date__via__Date_Key"."Year" = @year)
        GROUP BY "Dim_Merchant__via__Merchant_Key"."Category"
        ORDER BY "Dim_Merchant__via__Merchant_Key"."Category" ASC
    `;

    const result = await request.query(query);
    return result.recordset;
}


