import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthInterceptor } from "./util";
import { api } from "@/utils/constants/url";
import isSuccess from "@/utils/validation/response";

const type = "savemessages";

export const savemessagesApi = createApi({
    reducerPath: "savemessagesApi",
    baseQuery: baseQueryWithAuthInterceptor({
        baseUrl: api.baseURL,
        Headers: { "Content-Type": "application/json" }
    }),
    tagTypes: [type],
    endpoints: (builder) => ({
        getMessages: builder.query({
            query: (body) => {
                return {
                    url: `/getmessages`,
                    method: "POST",
                    body
                };
            },

            providesTags: [type],
        }),
        createMessages: builder.mutation({
            query: (body) => {
                return {
                    url: `/savemessages`,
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

export const { useGetMessagesQuery, useCreateMessagesMutation } = savemessagesApi;