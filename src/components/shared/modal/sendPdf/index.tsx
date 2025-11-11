import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";

import CommonModal from "@/components/commonModal/commonModal";
import { actions } from "@/redux/store";
import { defaultSendPdf } from "@/utils/constants/api/defaultValue";
import { Validation, useMessages } from "@/utils/validation/validation";
import { API } from "@/utils/constants/api/schemas";
import { InputItem } from "@/components/forms";
import { useSendPdfInMaiMutation } from "@/pages/api/sendPdfInMail";
import { isStatusInclude } from "@/utils/validation/response";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import LoadingOverlay from "../../loading";

const { DOCUMENT_TOOLBOX_TALK } = API;

const SendPdf = () => {
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.sendPdf);
    const messages = useMessages();
    const navigation = useRouter();
    const searchParams = useSearchParams();
    const { redirect } = useRouteRedirect();

    const TOOLBOX_TALK = JSON.parse((localStorage as any).getItem("TOOLBOX_TALK"));

    const handleClose = () => {
        dispatch(actions.modal.closeSendPdf());
    };

    const closePdfGenerator = () => {
        dispatch(actions.modal.closePdfGenerator());
    };

    const [sendPdfReq, { isLoading }] = useSendPdfInMaiMutation();

    const form = useForm({
        defaultValues: defaultSendPdf,
        resolver: yupResolver(Validation.SEND_PDF(messages)),
    });

    const {
        handleSubmit,
        setValue,
        formState: { errors },
    } = form;

    console.log("errors", errors);

    useEffect(() => {
        if (!data) return;
        console.log("data >>>>>:", data);
        setValue(DOCUMENT_TOOLBOX_TALK?.SEND_PDF?.PDF, data?.fileObject);
    }, [data]);

    const handleOnTalkCardClick = useMemo(
        () => () => {
            const params = { superiorId: TOOLBOX_TALK?.superiorId, talksId: TOOLBOX_TALK?._id, userId: TOOLBOX_TALK?.userId, language: TOOLBOX_TALK?.language };
            const queryParams = new URLSearchParams(params).toString();
            // redirect(`/single-toolbox-talk?${queryParams}`);
            // history.replaceState(null, '', `/home?${queryParams}`);

            redirect(`/home`);
        },
        [navigation]
    );

    const onSubmit = async (e: any) => {
        console.log("onSubmit", e);
        const formData = new FormData();
        formData.append("email", e.email);
        formData.append("pdf", e.pdf);
        const response = await sendPdfReq(formData);
        console.log("response", response, "document.pdf");
        if (isStatusInclude(response?.data?.status)) {
            actions?.document_step_form?.step1({});
            actions?.document_step_form?.step2({});
            actions?.document_step_form?.step3({});
            handleClose();
            closePdfGenerator();
            handleOnTalkCardClick();
        }
    };

    return (
        <>
            <LoadingOverlay isLoading={isLoading} />
            <CommonModal open={open} onClose={handleClose}>
                <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                    <Box>
                        <InputItem form={form} name={DOCUMENT_TOOLBOX_TALK.SEND_PDF.EMAIL} title="Email" placeholder="someone@example.com" />
                    </Box>
                    <Box mt={2}>
                        <Button variant="contained" type="submit">
                            Send
                        </Button>
                    </Box>
                </Box>
            </CommonModal>
        </>
    );
};

export default SendPdf;
