import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Box, Button, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";

import StepFormLayout from ".";
import Layout from "../../_layout";
import { defaultDocumentToolboxTalkStep2 } from "@/utils/constants/api/defaultValue";
import { ErrorMessage, InputItem, Label } from "@/components/forms/index";
import { API } from "@/utils/constants/api/schemas";
import { Validation, useMessages } from "@/utils/validation/validation";
import { actions } from "@/redux/store";
import { setFormValues } from "@/utils/constants/api/formData";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import SignatureField from "@/components/forms/SignatureField";
import { useI18n } from "@/utils/hooks/useI18n";
import { i18nConfig } from "../../../../i18n";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale) => ({
            params: { locale },
        })),
        fallback: false,
    };
}

export async function getStaticProps({ params }: { params: { locale: string } }) {
    return {
        props: {
            locale: params.locale,
        },
    };
}

const { DOCUMENT_TOOLBOX_TALK } = API;

// Deep clone utility to handle immutable objects
const deepClone = (obj: any) => JSON.parse(JSON.stringify(obj));

const Step2 = () => {
    const dispatch = useDispatch();
    const { redirect } = useRouteRedirect();
    const { t } = useI18n();
    const messages = useMessages();

    const { data: step1 } = useSelector((state: any) => state?.document_step_form?.step1);
    const { data } = useSelector((state: any) => state?.document_step_form?.step2);

    const form = useForm({
        defaultValues: {
            ...defaultDocumentToolboxTalkStep2,
            trainees: defaultDocumentToolboxTalkStep2.trainees?.length
                ? deepClone(defaultDocumentToolboxTalkStep2.trainees)
                : [{ firstName: "", lastName: "", company: "", signature: "" }],
        },
        resolver: yupResolver(Validation.DOCUMENT_TOOLBOX_TALK_STEP2(messages)),
    });

    const {
        handleSubmit,
        setValue,
        control,
        formState: { errors },
        watch,
    } = form;

    const { fields, append: appendSibling, remove: removeSibling } = useFieldArray({ control, name: "trainees" });

    const addTrainee = () => {
        // Use a fresh object to avoid immutable issues
        appendSibling({
            firstName: "",
            lastName: "",
            company: "",
            signature: "",
        });
    };

    const handleRemoveSibling = (index: number) => removeSibling(index);

    useEffect(() => {
        if (!data) return;
        // Deep clone data to avoid immutable issues
        const clonedData = deepClone(data);
        setFormValues(clonedData, setValue);
    }, [data, setValue]);

    const onSubmit = (formData: any) => {
        // Deep clone formData to ensure immutability doesn't affect Redux
        const clonedFormData = deepClone(formData);
        dispatch(actions.document_step_form.step2(clonedFormData));
        dispatch(actions.modal.openPdfGenerator({ ...step1, ...clonedFormData, open: true }));
        // Optionally redirect after modal
        // redirect("/document-toolbox-talk/step3");
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            {fields.map((field, index) => {
                const signatureValue: any = (watch as any)(`trainees[${index}].${DOCUMENT_TOOLBOX_TALK?.STEP2?.SIGNATURE}`);
                return (
                    <Box key={field.id} mb={2}>
                        {index !== 0 && (
                            <Button variant="contained" type="button" sx={{ ml: "auto", display: "block", mb: 1 }} onClick={() => handleRemoveSibling(index)}>
                                <Typography variant="h2" color="#fff">
                                    {t("documentToolboxTalk.step2.remove")}
                                </Typography>
                            </Button>
                        )}
                        <Box my={2}>
                            <InputItem
                                form={form}
                                name={`trainees[${index}].${DOCUMENT_TOOLBOX_TALK?.STEP2?.FIRST_NAME}`}
                                title={t("documentToolboxTalk.step2.firstName")}
                                placeholder={t("documentToolboxTalk.step2.firstName")}
                            />
                            <ErrorMessage error={errors?.trainees?.[index]?.[DOCUMENT_TOOLBOX_TALK.STEP2.FIRST_NAME]} />
                        </Box>
                        <Box my={2}>
                            <InputItem
                                form={form}
                                name={`trainees[${index}].${DOCUMENT_TOOLBOX_TALK?.STEP2?.LAST_NAME}`}
                                title={t("documentToolboxTalk.step2.lastName")}
                                placeholder={t("documentToolboxTalk.step2.lastName")}
                            />
                            <ErrorMessage error={errors?.trainees?.[index]?.[DOCUMENT_TOOLBOX_TALK.STEP2.LAST_NAME]} />
                        </Box>
                        <Box my={2}>
                            <InputItem
                                form={form}
                                name={`trainees[${index}].${DOCUMENT_TOOLBOX_TALK?.STEP2?.COMPANY}`}
                                title={t("documentToolboxTalk.step2.company")}
                                placeholder={t("documentToolboxTalk.step2.company")}
                            />
                            <ErrorMessage error={errors?.trainees?.[index]?.[DOCUMENT_TOOLBOX_TALK.STEP2.COMPANY]} />
                        </Box>
                        <SignatureField
                            title={t("documentToolboxTalk.step2.signature")}
                            control={control}
                            name={`trainees[${index}].${DOCUMENT_TOOLBOX_TALK?.STEP2?.SIGNATURE}`}
                            value={signatureValue}
                            setValue={setValue}
                        />
                        <ErrorMessage error={errors?.trainees?.[index]?.[DOCUMENT_TOOLBOX_TALK.STEP2.SIGNATURE]} />
                    </Box>
                );
            })}
            <Box mt={2} display="flex" gap={1}>
                <Button variant="contained" type="button" onClick={addTrainee}>
                    <Typography variant="h2" color="#fff">
                        {t("documentToolboxTalk.step2.addTrainee")}
                    </Typography>
                </Button>
                <Button variant="contained" type="submit">
                    <Typography variant="h2" color="#fff">
                        {t("documentToolboxTalk.step2.next")}
                    </Typography>
                </Button>
            </Box>
        </Box>
    );
};

export default Step2;

Step2.getLayout = function getLayout(page: React.ReactElement) {
    return (
        <Layout>
            <StepFormLayout>{page}</StepFormLayout>
        </Layout>
    );
};
