import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "category";

export const categoryApi = createApi({
    reducerPath: "categoryApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getCategoryData: builder.query({
            query: (body) => {
                return {
                    url: `/categorylist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        deleteCategoryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletecategory`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createCategoryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/addcategory`,
                    method: "POST",
                    body
                };
            },

            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        updateCategoryData: builder.mutation({
            query: (body) => {
                return {
                    url: `/editcategory`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        searchCategoryData: builder.query({
            query: (params) => {
                return {
                    url: `/searchInCategoryData`,
                    params
                };
            },
            providesTags: [type],
        })
    }),
});

export const { useGetCategoryDataQuery, useCreateCategoryDataMutation, useUpdateCategoryDataMutation, useDeleteCategoryDataMutation, useSearchCategoryDataQuery } = categoryApi;