import React, { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Box, Button, Grid2, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { parseISO, format, isValid } from "date-fns";

import StepFormLayout from ".";
import Layout from "../../_layout";
import { defaultDocumentToolboxTalkStep1 } from "@/utils/constants/api/defaultValue";
import { ErrorMessage, InputItem, Label } from "@/components/forms/index";
import { API } from "@/utils/constants/api/schemas";
import { actions } from "@/redux/store";
import { Validation, useMessages } from "@/utils/validation/validation";
import { setFormValues } from "@/utils/constants/api/formData";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import SignatureField from "@/components/forms/SignatureField";
import CommonDatePicker from "@/components/forms/datePicker";
import { useI18n } from "@/utils/hooks/useI18n";
import CardImagePlaceholder from "@/assets/cardImagePlaceholder.png";
import { fontWeight } from "html2canvas/dist/types/css/property-descriptors/font-weight";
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

const Step1 = () => {
    const [joinDate, setJoinDate] = useState(new Date());
    const { redirect } = useRouteRedirect();
    const navigation = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { data } = useSelector((state: any) => state?.document_step_form?.step1);
    const { t } = useI18n();
    const messages = useMessages();

    const form = useForm({
        defaultValues: defaultDocumentToolboxTalkStep1,
        resolver: yupResolver(Validation.DOCUMENT_TOOLBOX_TALK_STEP1(messages)),
    });

    const {
        handleSubmit,
        setValue,
        control,
        watch,
        formState: { errors },
        reset,
    }: any = form;

    useEffect(() => {
        if (!data) return;
        setFormValues(data, setValue);
        console.log("`${data?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]}`", new Date(data?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]));

        // const joinDate = parseDateManually(`${data?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]}`);
        // setValue(DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE, new Date(data?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]));
        setJoinDate(new Date(data?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]));
    }, [data, setValue]);

    const handleOpen = (e: any, data = { open: true, data: setValue }) => {
        actions.modal.openSignature({ ...data, open: true });
    };

    const navigateTOUrl = (url: string) => {
        navigation?.push(url);
    };

    const onSubmit = (e: any) => {
        console.log("finale", e);
        actions?.document_step_form?.step1(e);
        // navigateTOUrl("/document-toolbox-talk/step2");
        redirect("/document-toolbox-talk/step2");
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setValue(DOCUMENT_TOOLBOX_TALK?.STEP1?.ADD_PHOTO, imageUrl); //
        }
    };

    return (
        <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
            <Grid2 container spacing={3} columns={{ xs: 12 }}>
                <Grid2 size={{ xs: 12 }}>
                    <Typography variant="h2">{t("documentToolboxTalk.step1.MEETING_LEADER_INFORMATION")}</Typography>
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.PROJECT}
                        title={t("documentToolboxTalk.step1.project")}
                        placeholder={t("documentToolboxTalk.step1.project")}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.EMPLOYER}
                        title={t("documentToolboxTalk.step1.employer")}
                        placeholder={t("documentToolboxTalk.step1.employer")}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.FIRST_NAME}
                        title={t("documentToolboxTalk.step1.firstName")}
                        placeholder={t("documentToolboxTalk.step1.firstName")}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.LAST_NAME}
                        title={t("documentToolboxTalk.step1.lastName")}
                        placeholder={t("documentToolboxTalk.step1.lastName")}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12 }}>
                    <InputItem
                        form={form}
                        rows={3}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.ADDRESS}
                        title={t("documentToolboxTalk.step1.address")}
                        placeholder={t("documentToolboxTalk.step1.address")}
                        multiline={true}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12 }}>
                    <Typography variant="h2">{t("documentToolboxTalk.step1.MEETING_INFORMATION")}</Typography>
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <Label title={t("documentToolboxTalk.step1.date")} htmlFor={DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE} sx={{ fontWeight: "700", color: "#000" }} />
                    <Controller
                        control={control}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE}
                        render={({ field: { value, onChange } }) => {
                            return (
                                <Box>
                                    <CommonDatePicker
                                        value={joinDate}
                                        format="MM/dd/yyyy"
                                        views={["year", "month", "day"]}
                                        onChange={(date: any) => {
                                            onChange(date);
                                        }}
                                        sx={{ width: "100%" }}
                                    />
                                    {<ErrorMessage error={errors?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE]} />}
                                </Box>
                            );
                        }}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.SHIFT}
                        title={t("documentToolboxTalk.step1.shift")}
                        placeholder={t("documentToolboxTalk.step1.shift")}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.IN_CREW}
                        title={t("documentToolboxTalk.step1.inCrew")}
                        type="number"
                        placeholder={`${t("documentToolboxTalk.step1.inCrew")} (123)`}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, sm: 6 }}>
                    <InputItem
                        form={form}
                        name={DOCUMENT_TOOLBOX_TALK?.STEP1?.ATTENDING}
                        title={t("documentToolboxTalk.step1.attending")}
                        type="number"
                        placeholder={`${t("documentToolboxTalk.step1.attending")} (123)`}
                    />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                    <SignatureField
                        title={t("documentToolboxTalk.step1.signature")}
                        control={control}
                        name={DOCUMENT_TOOLBOX_TALK.STEP1.SIGNATURE}
                        value={`${watch()?.[DOCUMENT_TOOLBOX_TALK.STEP1.SIGNATURE]}`}
                        setValue={setValue}
                    />
                    <ErrorMessage error={errors?.[DOCUMENT_TOOLBOX_TALK.STEP1.SIGNATURE]} />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                    <Box onClick={() => fileInputRef.current?.click()}>
                        <Label title={t("documentToolboxTalk.step1.addImage")} sx={{ fontWeight: "700", color: "#000" }} />
                    </Box>
                    <input type="file" ref={fileInputRef} style={{ display: "none" }} accept="image/*" onChange={handleImageChange} />
                    <Box
                        width="100%"
                        height={200}
                        className="sigCanvas"
                        onClick={() => fileInputRef.current?.click()}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        sx={{ border: "1px dashed #ccc", cursor: "pointer", borderRadius: 2 }}
                    >
                        {watch()?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.ADD_PHOTO] ? (
                            <Image
                                src={watch()?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.ADD_PHOTO]}
                                alt="Selected"
                                width={0}
                                height={0}
                                sizes="100vw"
                                style={{ objectFit: "contain", width: "100%", height: "100%" }}
                            />
                        ) : (
                            <Image
                                src={CardImagePlaceholder}
                                alt=""
                                width={0}
                                height={0}
                                sizes="100vw"
                                style={{ objectFit: "contain", width: "100%", height: "50%" }}
                            />
                        )}
                    </Box>
                </Grid2>
            </Grid2>
            <Box mt={2}>
                <Button variant="contained" type="submit">
                    <Typography variant="h2" color="#fff">
                        {t("documentToolboxTalk.step1.next")}
                    </Typography>
                </Button>
            </Box>
        </Box>
    );
};

export default Step1;

Step1.getLayout = function getLayout(page: React.ReactElement) {
    return (
        <Layout>
            <StepFormLayout>{page}</StepFormLayout>
        </Layout>
    );
};
