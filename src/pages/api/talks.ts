import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "talks";

export const talksApi = createApi({
    reducerPath: "talksApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getTalksData: builder.query({
            query: (body) => {

                return {
                    url: `/talkslist`,
                    method: "POST",
                    body: body?.params
                };
            },
            providesTags: [type],
        }),
        deleteTalksData: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletetalks`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createTalksData: builder.mutation({
            query: (formData) => {
                return {
                    url: `/addtalks`,
                    method: "POST",
                    body: formData
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        updateTalksData: builder.mutation({
            query: (formData) => {
                return {
                    url: `/updatetalks`,
                    method: "POST",
                    body: formData
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        csvTalksUpload: builder.mutation({
            query: (formData) => {
                return {
                    url: "/csvtalksupload",
                    method: "POST",
                    body: formData
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        talksStatus: builder.mutation({
            query: (formData) => {
                return {
                    url: "/talksstatus",
                    method: "POST",
                    body: formData
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        getTalkWithDiffrentLaguage: builder.query({
            query: (body) => {
                return {
                    url: "/gettalkwithdiffrentlaguage",
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        addTalkWithLanguage: builder.mutation({
            query: (body) => {
                return {
                    url: "/addtalkwithlanguage",
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        sendTalksNotification: builder.mutation({
            query: (body) => {
                return {
                    url: "/sendnotification",
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        getTalkVersions: builder.query({
            query: (body) => {
                return {
                    url: `/getTalkVersion?talkId=${body?.talkId}`,
                    method: "GET",
                };
            },
            providesTags: [type],
        }),
        getTalkDataByVersionsId: builder.query({
            query: (body) => {
                return {
                    url: `/getTalkVersionById?versionId=${body?.versionId}`,
                    method: "GET",
                };
            },
            providesTags: [type],
        }),
        searchTalkData: builder.query({
            query: (params) => {
                return {
                    url: `/searchInTalkData`,
                    params
                };
            },
            providesTags: [type],
        })
    }),
});

export const {
    useGetTalksDataQuery,
    useCreateTalksDataMutation,
    useUpdateTalksDataMutation,
    useDeleteTalksDataMutation,
    useCsvTalksUploadMutation,
    useTalksStatusMutation,
    useGetTalkWithDiffrentLaguageQuery,
    useAddTalkWithLanguageMutation,
    useSendTalksNotificationMutation,
    useGetTalkVersionsQuery,
    useGetTalkDataByVersionsIdQuery,
    useSearchTalkDataQuery
} = talksApi;