import { setupListeners } from "@reduxjs/toolkit/query";
import { configureStore } from "@reduxjs/toolkit";
import _ from "lodash";

import document_step_form_Reducer, { document_step_form_Slice } from "./slices/document_step_form";
import modalReducer, { modalSlice } from "./slices/modalSlice";
import searchReducer, { searchSlice } from "./slices/search";
import create_to_direct_select_reducer, { create_to_direct_select_slice } from "./slices/createToDirectSelect";

import { herotalksApi } from "@/pages/api/herotalks";
import { indexedtalksApi } from "@/pages/api/indexedtalks";
import { categoryWithTagApi } from "@/pages/api/categorywithtag";
import { talksFromTagsApi } from "@/pages/api/gettalksfromtags";
import { sendPdfInMailApi } from "@/pages/api/sendPdfInMail";
import { authApi } from "@/pages/api/auth";
import { savemessagesApi } from "@/pages/api/savemessages";
import { homeFeaturedApi } from "@/pages/api/homeFeatured";
import { resourceTalksApi } from "@/pages/api/resourceTalks";
import { sponsorApi } from "@/pages/api/savesponsorImaheAndVideo";
import { libraryApi } from "@/pages/api/librarydata";
import { categoryApi } from "@/pages/api/category";
import { tagApi } from "@/pages/api/tag";
import { talksApi } from "@/pages/api/talks";
import { languageApi } from "@/pages/api/language";
import { profileApi } from "@/pages/api/profile";

export const makeStore: any = configureStore({
    reducer: {
        document_step_form: document_step_form_Reducer,
        modal: modalReducer,
        search: searchReducer,
        create_to_direct_select: create_to_direct_select_reducer,
        [herotalksApi.reducerPath]: herotalksApi.reducer,
        [indexedtalksApi.reducerPath]: indexedtalksApi.reducer,
        [categoryWithTagApi.reducerPath]: categoryWithTagApi.reducer,
        [talksFromTagsApi.reducerPath]: talksFromTagsApi.reducer,
        [sendPdfInMailApi.reducerPath]: sendPdfInMailApi.reducer,
        [authApi.reducerPath]: authApi.reducer,
        [savemessagesApi.reducerPath]: savemessagesApi.reducer,
        [homeFeaturedApi.reducerPath]: homeFeaturedApi.reducer,
        [resourceTalksApi.reducerPath]: resourceTalksApi.reducer,
        [sponsorApi.reducerPath]: sponsorApi.reducer,
        [libraryApi.reducerPath]: libraryApi.reducer,
        [categoryApi.reducerPath]: categoryApi.reducer,
        [tagApi.reducerPath]: tagApi.reducer,
        [talksApi.reducerPath]: talksApi.reducer,
        [languageApi.reducerPath]: languageApi.reducer,
        [profileApi.reducerPath]: profileApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ serializableCheck: false })
            .concat(herotalksApi.middleware)
            .concat(indexedtalksApi.middleware)
            .concat(categoryWithTagApi.middleware)
            .concat(sendPdfInMailApi.middleware)
            .concat(talksFromTagsApi.middleware)
            .concat(authApi.middleware)
            .concat(savemessagesApi.middleware)
            .concat(homeFeaturedApi.middleware)
            .concat(resourceTalksApi.middleware)
            .concat(sponsorApi.middleware)
            .concat(libraryApi.middleware)
            .concat(categoryApi.middleware)
            .concat(tagApi.middleware)
            .concat(talksApi.middleware)
            .concat(languageApi.middleware)
            .concat(profileApi.middleware),
});

setupListeners(makeStore.dispatch);

const createActions = (slice: any) => _.mapValues(slice.actions, (actionCreator: any) => (payload: any) => makeStore?.dispatch(actionCreator(payload)));

export const actions: any = {
    document_step_form: createActions(document_step_form_Slice),
    modal: createActions(modalSlice),
    search: createActions(searchSlice),
    create_to_direct_select: createActions(create_to_direct_select_slice),
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
