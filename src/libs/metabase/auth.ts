import "server-only";
import axios from "axios";

let token: string | null = null;
let expiredAt = 0;

const TTL = 1000 * 60 * 50;

export async function getMetabaseToken(): Promise<string | null> {
    const now = Date.now();

    if (token && now < expiredAt) {
        return token;
    }

    const res = await axios.post(
        `${process.env.METABASE_API_URL}/api/session`,
        {
            username: process.env.METABASE_USERNAME,
            password: process.env.METABASE_PASSWORD,
        }
    );

    token = res.data.id;
    expiredAt = now + TTL;

    return token;
}
