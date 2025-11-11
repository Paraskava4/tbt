import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";

const type = "talksFromTags";

export const talksFromTagsApi = createApi({
    reducerPath: "getTalksFromTagsApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getTalksFromTags: builder.query({
            query: (body) => {
                return {
                    url: `/gettalksfromtags`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
    }),
});

export const { useGetTalksFromTagsQuery } = talksFromTagsApi;