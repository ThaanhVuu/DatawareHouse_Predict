import "server-only";
import sql from "mssql";

const config: sql.config = {
    user: process.env.MSSQL_USER,
    password: process.env.MSSQL_PASSWORD,
    server: process.env.MSSQL_HOST!,
    port: Number(process.env.MSSQL_PORT),
    database: process.env.MSSQL_DATABASE,
    options: {
        encrypt: process.env.MSSQL_ENCRYPT === "true",
        trustServerCertificate: true,
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000,
    },
};

let pool: sql.ConnectionPool | null = null;

export async function getMssqlPool() {
    if (pool) return pool;

    pool = await sql.connect(config);
    return pool;
}
