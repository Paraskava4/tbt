import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "library";

export const libraryApi = createApi({
    reducerPath: "libraryApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getLibraryData: builder.query({
            query: (body) => {
                return {
                    url: `/librarydata`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        deleteLibraryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletelibrary`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createLibraryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/addlibrary`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        updateLibraryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/updatelibrary`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        searchLibrearyData: builder.query({
            query: (params) => {
                return {
                    url: `/searchInLibraryData`,
                    params
                };
            },
            providesTags: [type],
        })
    }),
});

export const { useGetLibraryDataQuery, useDeleteLibraryDataMutation, useCreateLibraryDataMutation, useUpdateLibraryDataMutation, useSearchLibrearyDataQuery } = libraryApi;