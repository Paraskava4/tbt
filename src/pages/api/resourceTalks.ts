
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "resourceTalks";

export const resourceTalksApi = createApi({
    reducerPath: "resourceTalksApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getResourceTalksList: builder.query({
            query: (body) => {
                return {
                    url: `/resourcetalkslist`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        deleteResourceTalk: builder.mutation({
            query: (body) => {
                return {
                    url: `/deleteresourcetalks`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createResourceTalk: builder.mutation({
            query: (body) => {
                return {
                    url: `/resourcetalks`,
                    method: "POST",
                    body
                };
            },
            transformErrorResponse: (response) => isSuccess(response),
            transformResponse: (response) => isSuccess(response),
            invalidatesTags: (error) => (!error ? [type] : [type]),
        }),
        createResourceTalkChangePosition: builder.mutation({
            query: (body) => {
                return {
                    url: `/chngposition`,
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

export const { useGetResourceTalksListQuery, useDeleteResourceTalkMutation, useCreateResourceTalkMutation, useCreateResourceTalkChangePositionMutation } = resourceTalksApi;