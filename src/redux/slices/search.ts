"user client";

import { createSlice } from "@reduxjs/toolkit";

const emptyObj = {
    data: null,
};

const handlePayload = ({ payload: data }: any) => ({
    data,
});

const initialState = {
    featuredTalkList: emptyObj,
    talksApi: emptyObj
};

export const searchSlice = createSlice({
    name: "search",
    initialState: initialState,
    reducers: {
        setFeaturedTalkListData: (state, action) => {
            state.featuredTalkList = handlePayload(action);
        },
        setTalksListData: (state, action) => {
            state.talksApi = handlePayload(action);
        },
    },
});

export const { setFeaturedTalkListData,setTalksListData } = searchSlice.actions;
export default searchSlice.reducer;
