import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";

const type = "indexedtalks";

export const indexedtalksApi = createApi({
    reducerPath: "indexedtalksApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getIndexedTalksApi: builder.query({
            query: (body) => {
                return {
                    url: `/indexedtalks`,
                    method: "POST",
                    body
                };
            },

            providesTags: [type],
        }),
    }),
});

export const { useGetIndexedTalksApiQuery } = indexedtalksApi;