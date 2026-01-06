import "server-only";
import axios from "axios";
import {getMetabaseToken} from "@/libs/metabase/auth";

export const metabaseHttp = axios.create({
    baseURL: process.env.METABASE_API_URL,
    timeout: 30_000
});
