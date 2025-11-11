
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";
import { url } from "inspector";

const type = "resourceTalks";

export const profileApi = createApi({
    reducerPath: "profileApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getProfile: builder.query({
            query: (body) => {
                return {
                    url: `/getprofile`,
                    method: "POST",
                    body
                };
            },
            providesTags: [type],
        }),
        updateProfile: builder.mutation({
            query: (body) => {
                return {
                    url: `/updateprofile`,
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

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;