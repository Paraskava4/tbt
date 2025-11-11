import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "language";

export const languageApi = createApi({
    reducerPath: "languageApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getLanguageData: builder.query({
            query: (body) => {
                return {
                    url: `/languagelist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        getLibrariesByLanguage: builder.query({
            query: (body) => {
                return {
                    url: `/librariesWithLanguage`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        getCategoriesByLanguage: builder.query({
            query: (body) => {
                return {
                    url: `/categorieswithlanguage`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        getTagsByLanguage: builder.query({
            query: (body) => {
                return {
                    url: `/tagswithlanguage`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
    }),
});

export const { useGetLanguageDataQuery, useGetLibrariesByLanguageQuery, useGetCategoriesByLanguageQuery, useGetTagsByLanguageQuery } = languageApi;