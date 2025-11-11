import { createSlice } from "@reduxjs/toolkit";

const emptyObj = {
    data: null,
};

const handlePayload = ({ payload: data }: any) => ({
    data,
});

const initialState = {
    step1: emptyObj,
    step2: emptyObj,
    step3: emptyObj,
};

export const document_step_form_Slice = createSlice({
    name: "search",
    initialState: initialState,
    reducers: {
        step1: (state, action) => {
            state.step1 = handlePayload(action);
        },
        step2: (state, action) => {
            state.step2 = handlePayload(action);
        },
        step3: (state, action) => {
            state.step3 = handlePayload(action);
        }
    },
});

export const { step1, step2, step3 } = document_step_form_Slice.actions;
export default document_step_form_Slice.reducer;
