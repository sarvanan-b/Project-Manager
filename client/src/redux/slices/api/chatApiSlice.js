import { apiSlice } from "../apiSlice";

const CHAT_URL = "/chat";

export const chatApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendMessage: builder.mutation({
      query: (message) => ({
        url: `${CHAT_URL}/message`,
        method: "POST",
        body: { message },
        credentials: "include",
      }),
    }),
    getUserContext: builder.query({
      query: () => ({
        url: `${CHAT_URL}/context`,
        method: "GET",
        credentials: "include",
      }),
    }),
  }),
});

export const {
  useSendMessageMutation,
  useGetUserContextQuery,
} = chatApiSlice;
