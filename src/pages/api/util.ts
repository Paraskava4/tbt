import { fetchBaseQuery } from "@reduxjs/toolkit/query";

export const baseQueryWithAuthInterceptor = (args: any) => {
    const baseQuery = fetchBaseQuery(args);
    return async (args: any, api: any, extraOptions: any) => {
        const result = await baseQuery(args, api, extraOptions);
        return result;
    };
};