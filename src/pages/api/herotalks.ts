import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";

const type = "herotalks";

export const herotalksApi = createApi({
    reducerPath: "herotalksApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getHeroTalks: builder.query({
            query: (body) => {
                return {
                    url: `/herotalks`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
    }),
});

export const { useGetHeroTalksQuery } = herotalksApi;
