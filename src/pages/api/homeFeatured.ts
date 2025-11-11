
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "homeFeatured";

export const homeFeaturedApi = createApi({
    reducerPath: "homeFeaturedApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getFeaturedTalksList: builder.query({
            query: (body) => {
                return {
                    url: `/featuredtalkslist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        createChangePosition: builder.mutation({
            query: (body) => {
                return {
                    url: `/changeposition`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        deleteFeaturedTalk: builder.mutation({
            query: (body) => {
                return {
                    url: `/deletefeaturedtalks`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        getTalkList: builder.query({
            query: (body) => {
                return {
                    url: "/talkslist",
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        createFeaturedTalks: builder.mutation({
            query: (body) => {
                return {
                    url: "/featuredtalks",
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createFeaturedTalkNotification: builder.mutation({
            query: (body) => {
                return {
                    url: "/ftalknotification",
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        seduleFeatureTalk: builder.mutation({
            query: (body) => {
                return {
                    url: "/scheduleFeaturedTalk",
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        getScheduledFeaturedTalk: builder.query({
            query: ({ userId }) => {
                return {
                    url: `/getScheduledFeaturedTalk?userId=${userId}`,
                    method: "GET",
                };
            },
            providesTags: [type],
            // transformErrorResponse: (response) => isSuccess(response),
            // transformResponse: (response) => isSuccess(response)
        }),
    }),
});

export const { useGetFeaturedTalksListQuery, useCreateChangePositionMutation, useDeleteFeaturedTalkMutation, useGetTalkListQuery, useCreateFeaturedTalksMutation, useCreateFeaturedTalkNotificationMutation,useGetScheduledFeaturedTalkQuery ,useSeduleFeatureTalkMutation} = homeFeaturedApi;