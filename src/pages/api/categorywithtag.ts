import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";

const type = "categoryWithTag";

export const categoryWithTagApi = createApi({
    reducerPath: "categoryWithTagApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getCategoryWithTagApi: builder.query({
            query: (body) => {
                return {
                    url: `/categorywithtag`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
    }),
});

export const { useGetCategoryWithTagApiQuery } = categoryWithTagApi;