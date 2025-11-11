

import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "resourceTalks";

export const sponsorApi = createApi({
    reducerPath: "sponsor",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        createSponsorData: builder.mutation({
            query: (body) => {
                return {
                    url: `/savesponsordata`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        getSponsorData: builder.query({
            query: (body) => {
                return {
                    url: `/sponsordatalist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        deleteSponsorData: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletesponsordata`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
    }),
});

export const { useCreateSponsorDataMutation, useGetSponsorDataQuery,useDeleteSponsorDataMutation } = sponsorApi;