import { categoryApi } from "@/pages/api/category";
import { createSlice } from "@reduxjs/toolkit";

const emptyObj = {
    data: null,
};

const handlePayload = ({ payload: data }: any) => ({
    data,
});

const initialState = {
    category: emptyObj,
    library: emptyObj,
    tag: emptyObj,
};

export const create_to_direct_select_slice = createSlice({
    name: "direct_select",
    initialState: initialState,
    reducers: {
        category: (state, action) => {
            state.category = handlePayload(action);
        },
        library: (state, action) => {
            state.library = handlePayload(action);
        },
        tag: (state, action) => {
            state.tag = handlePayload(action);
        },
    },
});

export const { category } = create_to_direct_select_slice.actions;
export default create_to_direct_select_slice.reducer;
