import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "tag";

export const tagApi = createApi({
    reducerPath: "tagApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getTagData: builder.query({
            query: (body) => {
                return {
                    url: `/taglist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        deleteTagData: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletetag`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createTagData: builder.mutation({
            query: (body) => {
                return {
                    url: `/addtag`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        updateTagData: builder.mutation({
            query: (body) => {
                return {
                    url: `/edittag`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        searchTagData: builder.query({
            query: (params) => {
                return {
                    url: `/searchInTagData`,
                    params
                };
            },
            providesTags: [type],
        })
    }),
});

export const { useGetTagDataQuery, useCreateTagDataMutation, useUpdateTagDataMutation, useDeleteTagDataMutation, useSearchTagDataQuery } = tagApi;