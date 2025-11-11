"user client";
import { createSlice } from "@reduxjs/toolkit";

const open = true;

const emptyObj = {
    open: false,
    data: null,
};

const handlePayload = ({ payload: data }: any) => ({
    open,
    data,
});

const initialState = {
    signature: emptyObj,
    pdfGenerator: emptyObj,
    search: emptyObj,
    sendPdf: emptyObj,
    loading: emptyObj,
    sendNotification: emptyObj,
    addFeaturedTalk: emptyObj,
    libraryCreateEdit: emptyObj,
    categoryCreateEdit: emptyObj,
    tagsCreateEdit: emptyObj,
    talksCreateEdit: emptyObj,
    delete: emptyObj,
    talksDuplicateAndErrorData: emptyObj,
    profile: emptyObj,
};

export const modalSlice = createSlice({
    name: "modal",
    initialState,
    reducers: {
        openSignature: (state, action) => {
            state.signature = handlePayload(action);
        },
        openPdfGenerator: (state, action) => {
            state.pdfGenerator = handlePayload(action);
        },
        openSearch: (state, action) => {
            state.search = handlePayload(action);
        },
        openSendPdf: (state, action) => {
            state.sendPdf = handlePayload(action);
        },
        openLoading: (state, action) => {
            state.loading = handlePayload(action);
        },
        openSendNotification: (state, action) => {
            state.sendNotification = handlePayload(action);
        },
        openAddFeaturedTalk: (state, action) => {
            state.addFeaturedTalk = handlePayload(action);
        },
        openLibraryCreateEdit: (state, action) => {
            state.libraryCreateEdit = handlePayload(action);
        },
        openCategoryCreateEdit: (state, action) => {
            state.categoryCreateEdit = handlePayload(action);
        },
        openTagsCreateEdit: (state, action) => {
            state.tagsCreateEdit = handlePayload(action);
        },
        openTalksCreateEdit: (state, action) => {
            state.talksCreateEdit = handlePayload(action);
        },
        openDelete: (state, action) => {
            state.delete = handlePayload(action);
        },
        openTalksDuplicateAndErrorData: (state, action) => {
            state.talksDuplicateAndErrorData = handlePayload(action);
        },
        openProfile: (state, action) => {
            state.profile = handlePayload(action);
        },
        closeSignature: (state) => {
            state.signature = emptyObj;
        },
        closePdfGenerator: (state) => {
            state.pdfGenerator = emptyObj;
        },
        closeSearch: (state) => {
            state.search = emptyObj;
        },
        closeSendPdf: (state) => {
            state.sendPdf = emptyObj;
        },
        closeLoading: (state) => {
            state.loading = emptyObj;
        },
        closeSendNotification: (state) => {
            state.sendNotification = emptyObj;
        },
        closeAddFeaturedTalk: (state) => {
            state.addFeaturedTalk = emptyObj;
        },
        closeLibraryCreateEdit: (state) => {
            state.libraryCreateEdit = emptyObj;
        },
        closeCategoryCreateEdit: (state) => {
            state.categoryCreateEdit = emptyObj;
        },
        closeTagsCreateEdit: (state) => {
            state.tagsCreateEdit = emptyObj;
        },
        closeTalksCreateEdit: (state) => {
            state.talksCreateEdit = emptyObj;
        },
        closeDelete: (state) => {
            state.delete = emptyObj;
        },
        closeTalksDuplicateAndErrorData: (state) => {
            state.talksDuplicateAndErrorData = emptyObj;
        },
        closeProfile: (state) => {
            state.profile = emptyObj;
        }
    },
});

export const {
    openSignature,
    closeSignature,
    openPdfGenerator,
    closePdfGenerator,
    openSearch,
    closeSearch,
    openSendPdf,
    closeSendPdf,
    openLoading,
    closeLoading,
    openSendNotification,
    closeSendNotification,
    openAddFeaturedTalk,
    closeAddFeaturedTalk,
    openLibraryCreateEdit,
    closeLibraryCreateEdit,
    openCategoryCreateEdit,
    closeCategoryCreateEdit,
    openTagsCreateEdit,
    closeTagsCreateEdit,
    openTalksCreateEdit,
    closeTalksCreateEdit,
    openDelete,
    closeDelete,
    openTalksDuplicateAndErrorData,
    closeTalksDuplicateAndErrorData,
    openProfile,
    closeProfile
} = modalSlice.actions;
export default modalSlice.reducer;
