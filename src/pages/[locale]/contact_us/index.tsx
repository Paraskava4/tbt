import React from "react";

import { Box, Button, Typography } from "@mui/material";
import { defaultContactUs } from "@/utils/constants/api/defaultValue";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Validation, useMessages } from "@/utils/validation/validation";
import { InputItem } from "@/components/forms";
import { API } from "@/utils/constants/api/schemas";
import { useCreateContactUsApiMutation } from "@/pages/api/contactUs";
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

type Props = {};

const { CONTACT_US } = API;

const Contact_Us = (props: Props) => {
    const { t } = useI18n();
    const [contactUsReq] = useCreateContactUsApiMutation();
    const messages = useMessages();
    // const { t } = useI18n();

    const form = useForm({
        defaultValues: defaultContactUs,
        resolver: yupResolver(Validation.CONTACT_US(messages)),
    });

    const {
        handleSubmit,
        formState: { errors },
        reset,
    }: any = form;

    const onSubmit = (data: any) => {
        const response = contactUsReq(data);
        console.log("response >>>>>>>:", response);
    };

    return (
        <Box>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <Box height={115}>
                    <InputItem form={form} name={CONTACT_US.FIRST_NAME} title={t("contact_us.firstName")} />
                </Box>
                <Box height={115}>
                    <InputItem form={form} name={CONTACT_US.EMAIL} title={t("contact_us.email")} />
                </Box>
                <Box>
                    <InputItem form={form} name={CONTACT_US.MESSAGE} rows={4} multiline title={t("contact_us.message")} />
                </Box>
                <Button variant="contained" type="submit" sx={{ mt: 2 }}>
                    <Typography variant="h2" color="#fff">
                        Submit
                    </Typography>
                </Button>
            </Box>
        </Box>
    );
};

export default Contact_Us;
