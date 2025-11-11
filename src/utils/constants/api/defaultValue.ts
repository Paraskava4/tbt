import { API } from "./schemas";

const { DOCUMENT_TOOLBOX_TALK, CONTACT_US } = API;
const { LOGIN, RESET_PASSWORD, HEADER_MESSAGE, RESOURCE_TALK_TITLE, HEADER_DESCRIPTION, ABOVE_TALK_TITLE, ABOVE_RESOURCE_MESSAGE_TALK_TITLE, SEND_NOTIFICATION, Add_FEATURED_TALK, SPONSOR_IMAGE_AND_VIDEO, LIBRARY_CREATE_UPDATE, CATEGORY_CREATE_UPDATE, TAGS_CREATE_UPDATE, TALKS_CREATE_UPDATE, PROFILE, NEW_RESET_PASSWORD } = API?.ADMIN;

export const defaultDocumentToolboxTalkStep1 = {
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.FIRST_NAME]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.PROJECT]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.EMPLOYER]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.ADDRESS]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.FIRST_NAME]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.LAST_NAME]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]: `${new Date()}`,
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.SHIFT]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.IN_CREW]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.ATTENDING]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.SIGNATURE]: "",
    [DOCUMENT_TOOLBOX_TALK?.STEP1?.ADD_PHOTO]: ""
};

export const defaultDocumentToolboxTalkStep2 = {
    trainees: [
        {
            [DOCUMENT_TOOLBOX_TALK?.STEP2?.FIRST_NAME]: "",
            [DOCUMENT_TOOLBOX_TALK?.STEP2?.LAST_NAME]: "",
            [DOCUMENT_TOOLBOX_TALK?.STEP2?.COMPANY]: "",
            [DOCUMENT_TOOLBOX_TALK?.STEP2?.SIGNATURE]: "",
        },
    ],
};

export const defaultDocumentToolboxTalkStep3 = {
    [DOCUMENT_TOOLBOX_TALK?.STEP3?.ADDITIONAL_NOTES]: "",
};

export const defaultSendPdf = {
    [DOCUMENT_TOOLBOX_TALK?.SEND_PDF?.EMAIL]: "",
    [DOCUMENT_TOOLBOX_TALK?.SEND_PDF?.PDF]: {},
};

export const defaultContactUs = {
    [CONTACT_US.FIRST_NAME]: "",
    [CONTACT_US.EMAIL]: "",
    [CONTACT_US.MESSAGE]: ""
};

export const defaultAdminLogin = {
    [LOGIN.USER_NAME]: "",
    [LOGIN.PASSWORD]: ""
};

export const defaultResetPassword = {
    [RESET_PASSWORD.EMAIL]: ""
};
export const defaultNewResetPassword = {
    [NEW_RESET_PASSWORD?.NEW_PASSWORD]: "",
    [NEW_RESET_PASSWORD?.CONFIRM_PASSWORD]: ""
};

// export const defaultHeaderMessage = [{
//     [HEADER_MESSAGE.ENGLISH]: "",

// }];

export const defaultHeaderMessage = {
    [HEADER_MESSAGE.ENGLISH]: "",
    [HEADER_MESSAGE.SPANISH]: "",
    [HEADER_MESSAGE.RUSSIAN]: ""
};

export const defaultHeaderDescription = {
    [HEADER_DESCRIPTION.ENGLISH]: "",
    [HEADER_DESCRIPTION.SPANISH]: "",
    [HEADER_DESCRIPTION.RUSSIAN]: ""
};

export const defaultAboveTalkTitle = {
    [ABOVE_TALK_TITLE.ENGLISH]: "",
    [ABOVE_TALK_TITLE.SPANISH]: "",
    [ABOVE_TALK_TITLE.RUSSIAN]: ""
};

export const defaultResourceTalkTitle = {
    [RESOURCE_TALK_TITLE.ENGLISH]: "",
    [RESOURCE_TALK_TITLE.SPANISH]: "",
    [RESOURCE_TALK_TITLE.RUSSIAN]: ""
};

export const defaultResourceMessagesAboveTalkTitle = {
    [ABOVE_RESOURCE_MESSAGE_TALK_TITLE.ENGLISH]: "",
    [ABOVE_RESOURCE_MESSAGE_TALK_TITLE.SPANISH]: "",
    [ABOVE_RESOURCE_MESSAGE_TALK_TITLE.RUSSIAN]: ""
};

export const defaultSendNotification = {
    [SEND_NOTIFICATION.TITLE]: "",
    [SEND_NOTIFICATION.MESSAGE]: ""
};

export const defaultAddFeaturedTalk = {
    [Add_FEATURED_TALK.TITLE]: "",
    [Add_FEATURED_TALK.IS_SCHEDULE_DATE]: "",
    [Add_FEATURED_TALK.SCHEDULE_DATE]: "",
};

export const defaultSponsorImageVideo = {
    [SPONSOR_IMAGE_AND_VIDEO.IMAGE]: {},
    [SPONSOR_IMAGE_AND_VIDEO.IMAGE_LINK]: "",
    [SPONSOR_IMAGE_AND_VIDEO.SAVE_EMBED_VIDEO]: ""
};

export const defaultCreateUpdateLibrary = {
    [LIBRARY_CREATE_UPDATE.IMAGE]: {},
    [LIBRARY_CREATE_UPDATE.NAME]: "",
    [LIBRARY_CREATE_UPDATE.LANGUAGE]: ""
};

export const defaultCreateUpdateCategory = {
    [CATEGORY_CREATE_UPDATE.NAME]: "",
    [CATEGORY_CREATE_UPDATE.LANGUAGE]: ""
};

export const defaultCreateUpdateTags = {
    [TAGS_CREATE_UPDATE.NAME]: "",
    [TAGS_CREATE_UPDATE.LANGUAGE]: ""
};

export const defaultCreateUpdateTalks = {
    [TALKS_CREATE_UPDATE.TITLE]: "",
    [TALKS_CREATE_UPDATE.LANGUAGE]: { label: "", value: "" },
    [TALKS_CREATE_UPDATE.LIBRARY]: [],
    [TALKS_CREATE_UPDATE.CATEGORY]: [],
    [TALKS_CREATE_UPDATE.TAG]: [],
    [TALKS_CREATE_UPDATE.DESCRIPTION]: "",
    [TALKS_CREATE_UPDATE.IMAGE]: "",
    [TALKS_CREATE_UPDATE.CREATED_AT]: "",
    [TALKS_CREATE_UPDATE.DETAILS]: "",
    [TALKS_CREATE_UPDATE.STATUS]: "",
    [TALKS_CREATE_UPDATE.SCHEDULE_DATE]: ""
};

export const defaultProfile = {
    [PROFILE.FIRST_NAME]: "",
    [PROFILE.LAST_NAME]: "",
    [PROFILE.IMAGE]: "",
}

