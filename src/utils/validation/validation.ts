import * as Yup from "yup";
import { API } from "../constants/api/schemas";
import { useI18n } from "../hooks/useI18n";

// Create a custom hook to retrieve messages
export const useMessages = () => {
    const { t } = useI18n();
    return {
        REQUIRED: t("formErrors.REQUIRED"),
        FIRST_NAME_REQUIRED: t("formErrors.FIRST_NAME_REQUIRED"),
        LAST_NAME_REQUIRED: t("formErrors.LAST_NAME_REQUIRED"),
        PROJECT_REQUIRED: t("formErrors.PROJECT_REQUIRED"),
        EMPLOYER_REQUIRED: t("formErrors.EMPLOYER_REQUIRED"),
        ADDRESS_REQUIRED: t("formErrors.ADDRESS_REQUIRED"),
        DATE_REQUIRED: t("formErrors.DATE_REQUIRED"),
        SHIFT_REQUIRED: t("formErrors.SHIFT_REQUIRED"),
        IN_CREW_REQUIRED: t("formErrors.IN_CREW_REQUIRED"),
        ATTENDING_REQUIRED: t("formErrors.ATTENDING_REQUIRED"),
        SIGNATURE_REQUIRED: t("formErrors.SIGNATURE_REQUIRED"),
        ADD_PHOTO_VALID: t("formErrors.ADD_PHOTO_VALID"),
        VALID_STR: t("formErrors.VALID_STR"),
        VALID_EMAIL: t("formErrors.VALID_EMAIL"),
        MIN_PASSWORD: t("formErrors.MIN_PASSWORD"),
        VALID_COUNT: t("formErrors.VALID_COUNT"),
        VALID_URL: t("formErrors.VALID_URL"),
        VALID_IMG: t("formErrors.VALID_IMG"),
        VALID_MOBILE: t("formErrors.VALID_MOBILE"),
        ADDITIONAL_NOTES_REQUIRED: t("formErrors.ADDITIONAL_NOTES_REQUIRED"),
    };
};

const { DOCUMENT_TOOLBOX_TALK, CONTACT_US } = API;
const {
    LOGIN,
    RESET_PASSWORD,
    SEND_NOTIFICATION,
    Add_FEATURED_TALK,
    LIBRARY_CREATE_UPDATE,
    CATEGORY_CREATE_UPDATE,
    TAGS_CREATE_UPDATE,
    TALKS_CREATE_UPDATE,
    PROFILE,
    NEW_RESET_PASSWORD,
} = API.ADMIN;

export const Validation = {
    DOCUMENT_TOOLBOX_TALK_STEP1: (messages: any) =>
        Yup.object().shape({
            [DOCUMENT_TOOLBOX_TALK?.STEP1.FIRST_NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.FIRST_NAME_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.LAST_NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.LAST_NAME_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.PROJECT]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.PROJECT_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.EMPLOYER]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.EMPLOYER_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.ADDRESS]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.ADDRESS_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.DATE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.DATE_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.SHIFT]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.SHIFT_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.IN_CREW]: Yup.string()
                .trim(() => messages.VALID_COUNT)
                .required(() => messages.IN_CREW_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.ATTENDING]: Yup.string()
                .trim(() => messages.VALID_COUNT)
                .required(() => messages.ATTENDING_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.SIGNATURE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.SIGNATURE_REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.STEP1.ADD_PHOTO]: Yup.string(),
        }),

    DOCUMENT_TOOLBOX_TALK_STEP2: (messages: any) =>
        Yup.object().shape({
            trainees: Yup.array().of(
                Yup.object().shape({
                    [DOCUMENT_TOOLBOX_TALK?.STEP2?.FIRST_NAME]: Yup.string()
                        .trim(() => messages.VALID_STR)
                        .required(() => messages.FIRST_NAME_REQUIRED),
                    [DOCUMENT_TOOLBOX_TALK?.STEP2?.LAST_NAME]: Yup.string()
                        .trim(() => messages.VALID_STR)
                        .required(() => messages.LAST_NAME_REQUIRED),
                    [DOCUMENT_TOOLBOX_TALK?.STEP2?.COMPANY]: Yup.string()
                        .trim(() => messages.VALID_STR)
                        .required(() => messages.EMPLOYER_REQUIRED),
                    [DOCUMENT_TOOLBOX_TALK?.STEP2?.SIGNATURE]: Yup.string()
                        .trim(() => messages.VALID_STR)
                        .required(() => messages.SIGNATURE_REQUIRED),
                })
            ),
        }),

    // DOCUMENT_TOOLBOX_TALK_STEP3: (messages: any) =>
    //     Yup.object().shape({
    //         [DOCUMENT_TOOLBOX_TALK.STEP3.ADDITIONAL_NOTES]: Yup.string()
    //             .trim(() => messages.VALID_STR)
    //             .required(() => messages.ADDITIONAL_NOTES_REQUIRED),
    //     }),

    SEND_PDF: (messages: any) =>
        Yup.object().shape({
            [DOCUMENT_TOOLBOX_TALK?.SEND_PDF?.EMAIL]: Yup.string()
                .trim(() => messages.VALID_STR)
                .email(() => messages.VALID_EMAIL)
                .required(() => messages.REQUIRED),
            [DOCUMENT_TOOLBOX_TALK?.SEND_PDF?.PDF]: Yup.mixed(),
        }),

    CONTACT_US: (messages: any) =>
        Yup.object().shape({
            [CONTACT_US.FIRST_NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.FIRST_NAME_REQUIRED),
            [CONTACT_US.EMAIL]: Yup.string()
                .trim(() => messages.VALID_STR)
                .email(() => messages.VALID_EMAIL)
                .required(() => messages.REQUIRED),
            [CONTACT_US.MESSAGE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
        }),

    // ADMIN ----------------------------------------------------------------

    LOGIN: (messages: any) =>
        Yup.object().shape({
            [LOGIN.USER_NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
            [LOGIN.PASSWORD]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
        }),
    RESET_PASSWORD: (messages: any) =>
        Yup.object().shape({
            [RESET_PASSWORD.EMAIL]: Yup.string()
                .trim(() => messages.VALID_STR)
                .email(() => messages.VALID_EMAIL)
                .required(() => messages.REQUIRED),
        }),
    NEW_RESET_PASSWORD: (messages: any) =>
        Yup.object().shape({
            [NEW_RESET_PASSWORD.NEW_PASSWORD]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
            [NEW_RESET_PASSWORD.CONFIRM_PASSWORD]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
        }),
    SEND_NOTIFICATION: (messages: any) =>
        Yup.object().shape({
            [SEND_NOTIFICATION.TITLE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
            [SEND_NOTIFICATION.MESSAGE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
        }),
    Add_FEATURED_TALK: (messages: any, isScheduleDate: boolean) => {
        // Define the base schema first
        const baseSchema = {
            [Add_FEATURED_TALK.TITLE]: Yup.string().trim(),
            // [Add_FEATURED_TALK.IS_SCHEDULE_DATE]: Yup.boolean(),
            [Add_FEATURED_TALK.SCHEDULE_DATE]: Yup.string().trim(() => messages.VALID_STR),
        };

        // Conditionally add validation for SCHEDULE_DATE when it's required
        if (isScheduleDate) {
            (baseSchema as any)[Add_FEATURED_TALK.SCHEDULE_DATE] = Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED);
        }

        console.log("isScheduleDate >>>>>;", isScheduleDate);
        // Return the full validation schema
        return Yup.object().shape(baseSchema);
    },
    LIBRARY_CREATE_UPDATE: (messages: any) =>
        Yup.object().shape({
            [LIBRARY_CREATE_UPDATE.NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED)?.nullable(),
            [LIBRARY_CREATE_UPDATE.IMAGE]: Yup.mixed()
                .test("is-file", "Image must be a valid file", (value) => {
                    // Ensure value is not empty and is a File object
                    return value instanceof File;
                })
                .required("Image is required"),
            [LIBRARY_CREATE_UPDATE.LANGUAGE]: Yup.string()
                // .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED).nullable(),
        }),
    CATEGORY_CREATE_UPDATE: (messages: any) =>
        Yup.object().shape({
            [CATEGORY_CREATE_UPDATE.NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED).nullable(),
            [CATEGORY_CREATE_UPDATE.LANGUAGE]: Yup.string()
                // .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED).nullable(),
        }),
    TAGS_CREATE_UPDATE: (messages: any) =>
        Yup.object().shape({
            [TAGS_CREATE_UPDATE.NAME]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED).nullable(),
            [TAGS_CREATE_UPDATE.LANGUAGE]: Yup.string()
                // .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED).nullable(),
        }),
    TALK_CREATE_UPDATE: (messages: any, isEditable: any, scheduleDate: any) => {
        const baseSchema = {
            [TALKS_CREATE_UPDATE.LANGUAGE]: Yup.object()
                .shape({
                    value: Yup.string()?.required("language is required"),
                    label: Yup.string()?.required("language is required"),
                })
                ?.required("language is required"),
            [TALKS_CREATE_UPDATE.LIBRARY]: Yup.array()
                .of(
                    Yup.object().shape({
                        value: Yup.string(),
                        label: Yup.string(),
                    })
                )
                .min(1, "min 1 library is required"),
            [TALKS_CREATE_UPDATE.CATEGORY]: Yup.array()
                .of(
                    Yup.object().shape({
                        value: Yup.string(),
                        label: Yup.string(),
                    })
                )
                .min(1, "min 1 category is required"),
            [TALKS_CREATE_UPDATE.TAG]: Yup.array()
                .of(
                    Yup.object().shape({
                        value: Yup.string(),
                        label: Yup.string(),
                    })
                )
                .min(1, "min 1 tag is required"),
            [TALKS_CREATE_UPDATE.TITLE]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
            [TALKS_CREATE_UPDATE.SCHEDULE_DATE]: Yup.string(),
            [TALKS_CREATE_UPDATE.DESCRIPTION]: Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED),
        };

        // Add IMAGE validation only if not editable
        if (!isEditable) {
            (baseSchema as any)[TALKS_CREATE_UPDATE.IMAGE] = Yup.mixed()
                .test("is-file", "Image must be a valid file", (value) => {
                    // Ensure value is not empty and is a File object
                    return value instanceof File;
                })
                .required("Image is required");
        }
        if (scheduleDate) {
            (baseSchema as any)[TALKS_CREATE_UPDATE.SCHEDULE_DATE] = Yup.string()
                .trim(() => messages.VALID_STR)
                .required(() => messages.REQUIRED);
        }

        return Yup.object().shape(baseSchema);
    },
    PROFILE: (messages: any) =>
        Yup.object().shape({
            [PROFILE.FIRST_NAME]: Yup.string(),
            [PROFILE.LAST_NAME]: Yup.string(),
            [PROFILE.IMAGE]: Yup.mixed(),
        }),
};
