import CommonModal from "@/components/commonModal/commonModal";
import { InputItem } from "@/components/forms";
import { useCreateFeaturedTalkNotificationMutation } from "@/pages/api/homeFeatured";
import { useSendTalksNotificationMutation } from "@/pages/api/talks";
import { actions } from "@/redux/store";
import { defaultSendNotification } from "@/utils/constants/api/defaultValue";
import { API } from "@/utils/constants/api/schemas";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const { SEND_NOTIFICATION } = API.ADMIN;

const SendNotification = (props: Props) => {
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.sendNotification);
    const messages = useMessages();
    const userId = useSessionStorage("userid");
    const talksId = data?.data?._id;
    const [createFeaturedTalkNotificationReq] = useCreateFeaturedTalkNotificationMutation();
    const [createTalksNotificationReq] = useSendTalksNotificationMutation();

    console.log("talksId", talksId);

    const handleClose = () => {
        dispatch(actions.modal.closeSendNotification());
    };

    const form = useForm({
        defaultValues: defaultSendNotification,
        resolver: yupResolver(Validation.SEND_NOTIFICATION(messages)),
    });

    const { handleSubmit } = form;

    const onSubmit = async (formData: any) => {
        console.log("formData", { ...formData, userId: userId });
        if (!talksId) {
            const response = await createFeaturedTalkNotificationReq({ ...formData, userId: userId });
        } else {
            const response = await createTalksNotificationReq({ ...formData, userId: userId, talksId: talksId });
        }
        handleClose();
    };

    return (
        <CommonModal open={open} onClose={handleClose} width={"sm"} title="Send Notification">
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <InputItem form={form} name={SEND_NOTIFICATION?.TITLE} />
                <InputItem form={form} name={SEND_NOTIFICATION?.MESSAGE} multiline rows={3} />
                <Button type="submit" sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                    Send
                </Button>
            </Box>
        </CommonModal>
    );
};

export default SendNotification;
