import React, { useEffect, useState } from "react";
import { Box, Button, Grid2, Typography } from "@mui/material";
import { InputItem } from "@/components/forms";
import {
    defaultAboveTalkTitle,
    defaultHeaderDescription,
    defaultHeaderMessage,
    defaultResourceMessagesAboveTalkTitle,
    defaultResourceTalkTitle,
} from "@/utils/constants/api/defaultValue";
import { useForm } from "react-hook-form";
import { API } from "@/utils/constants/api/schemas";
import { useCreateMessagesMutation, useGetMessagesQuery } from "@/pages/api/savemessages";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { isValidArray } from "@/utils/validation/array";

type Props = {};
const { HEADER_MESSAGE, HEADER_DESCRIPTION, ABOVE_TALK_TITLE, RESOURCE_TALK_TITLE, ABOVE_RESOURCE_MESSAGE_TALK_TITLE } = API?.ADMIN;

const Messages = (props: Props) => {
    const [getMessageIdRes, setGetMessageIdRes]: any = useState([]);
    const userId = useSessionStorage("userid");
    console.log("userId", userId);

    const { data: messagesIdRes } = useGetMessagesQuery({ userId: userId }, { skip: !userId, refetchOnFocus: true });
    const [createMessageReq] = useCreateMessagesMutation();

    useEffect(() => {
        if (!isStatusInclude(messagesIdRes?.status)) return;
        setGetMessageIdRes(messagesIdRes?.data);
    }, [messagesIdRes]);

    const formHeaderMessage = useForm({
        defaultValues: defaultHeaderMessage,
    });
    const formHeaderDescription = useForm({
        defaultValues: defaultHeaderDescription,
    });
    const formAboveTalkTitle = useForm({
        defaultValues: defaultAboveTalkTitle,
    });
    const formResourceTalkTitle = useForm({
        defaultValues: defaultResourceTalkTitle,
    });
    const formResourceMessagesAboveTalkTitle = useForm({
        defaultValues: defaultResourceMessagesAboveTalkTitle,
    });

    const { handleSubmit: headerMessageHandleSubmit, setValue: headerMessageSetValue } = formHeaderMessage;
    const { handleSubmit: headerDescriptionHandleSubmit, setValue: headerDescriptionSetValue } = formHeaderDescription;
    const { handleSubmit: aboveTalkTitleHandleSubmit, setValue: aboveTalkTitleSetValue } = formAboveTalkTitle;
    const { handleSubmit: formResourceTalkTitleHandleSubmit, setValue: formResourceTalkTitleSetValue } = formResourceTalkTitle;
    const { handleSubmit: formResourceMessagesAboveTalkTitleHandleSubmit, setValue: formResourceMessagesAboveTalkTitleSetValue } =
        formResourceMessagesAboveTalkTitle;

    const mapMessageData: any = (data: any, messageIdRes: any) => {
        const keyNames = Object?.keys(data);
        return messageIdRes?.map((getMessageIdResItem: any, index: number) => {
            if ((getMessageIdResItem as any)?.language === keyNames[index]) {
                return {
                    message: data?.[keyNames[index]],
                    language: keyNames[index],
                    userId: userId,
                    messageId: (getMessageIdResItem as any)?._id,
                };
            }
        });
    };

    const messageApiCall = async (apiData: any) => {
        const response = await createMessageReq(apiData);
        console.log("response", response);
    };

    const onHeaderMessageSubmit = (HeaderMessageData: any) => {
        const getData = mapMessageData(HeaderMessageData, getMessageIdRes);
        console.log("getData >>>>>>>:", getData);
        messageApiCall({ headerMsg: getData });
    };
    const onHeaderDescriptionSubmit = (HeaderDescription: any) => {
        const getData = mapMessageData(HeaderDescription, getMessageIdRes);
        console.log("HeaderDescription >>>>>>:", getData);
        messageApiCall({ headerDescription: getData });
    };
    const onAboveTalkTitleSubmit = (AboveTalkTitle: any) => {
        const getData = mapMessageData(AboveTalkTitle, getMessageIdRes);
        console.log("AboveTalkTitle >>>>>>:", getData);
        messageApiCall({ aboveTalkTitleMsg: getData });
    };
    const onFormResourceTalkTitleSubmit = (FormResourceTalkTitle: any) => {
        const getData = mapMessageData(FormResourceTalkTitle, getMessageIdRes);
        console.log("FormResourceTalkTitle >>>>>>:", getData);
        messageApiCall({ resourceTalkTitle: getData });
    };
    const onFormResourceMessagesAboveTalkTitleSubmit = (FormResourceMessagesAboveTalkTitle: any) => {
        const getData = mapMessageData(FormResourceMessagesAboveTalkTitle, getMessageIdRes);
        console.log("FormResourceMessagesAboveTalkTitle >>>>>>:", getData);
        messageApiCall({ aboveResourceTalkTitleMsg: getData });
    };

    useEffect(() => {
        if (isValidArray(getMessageIdRes)) {
            headerMessageSetValue(HEADER_MESSAGE?.ENGLISH, getMessageIdRes?.[0]?.headermsg);
            headerMessageSetValue(HEADER_MESSAGE?.SPANISH, getMessageIdRes?.[1]?.headermsg);
            headerMessageSetValue(HEADER_MESSAGE?.RUSSIAN, getMessageIdRes?.[2]?.headermsg);

            headerDescriptionSetValue(HEADER_DESCRIPTION?.ENGLISH, getMessageIdRes?.[0]?.headerdescription);
            headerDescriptionSetValue(HEADER_DESCRIPTION?.SPANISH, getMessageIdRes?.[1]?.headerdescription);
            headerDescriptionSetValue(HEADER_DESCRIPTION?.RUSSIAN, getMessageIdRes?.[2]?.headerdescription);

            aboveTalkTitleSetValue(ABOVE_TALK_TITLE?.ENGLISH, getMessageIdRes?.[0]?.talkmsg);
            aboveTalkTitleSetValue(ABOVE_TALK_TITLE?.SPANISH, getMessageIdRes?.[1]?.talkmsg);
            aboveTalkTitleSetValue(ABOVE_TALK_TITLE?.RUSSIAN, getMessageIdRes?.[2]?.talkmsg);

            formResourceTalkTitleSetValue(ABOVE_RESOURCE_MESSAGE_TALK_TITLE?.ENGLISH, getMessageIdRes?.[0]?.resourcetitlemsg);
            formResourceTalkTitleSetValue(ABOVE_RESOURCE_MESSAGE_TALK_TITLE?.SPANISH, getMessageIdRes?.[1]?.resourcetitlemsg);
            formResourceTalkTitleSetValue(ABOVE_RESOURCE_MESSAGE_TALK_TITLE?.RUSSIAN, getMessageIdRes?.[2]?.resourcetitlemsg);

            formResourceMessagesAboveTalkTitleSetValue(RESOURCE_TALK_TITLE?.ENGLISH, getMessageIdRes?.[0]?.resourcemsg);
            formResourceMessagesAboveTalkTitleSetValue(RESOURCE_TALK_TITLE?.SPANISH, getMessageIdRes?.[1]?.resourcemsg);
            formResourceMessagesAboveTalkTitleSetValue(RESOURCE_TALK_TITLE?.RUSSIAN, getMessageIdRes?.[2]?.resourcemsg);
        }
    }, [getMessageIdRes]);

    return (
        <Box>
            <Grid2 container rowSpacing={1} spacing={3} columns={{ xs: 1, md: 12 }}>
                <Grid2 size={{ xs: 1, sm: 6 }}>
                    <Box>
                        <Typography sx={{ p: 2, bgcolor: "#E77D25", color: "#fff", borderRadius: 1 }}>Featured Messages</Typography>
                        <Box>
                            <Button sx={{ my: 2, p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, ":disabled": { color: "#fff" } }} disabled>
                                Header message
                            </Button>
                            <Box component={"form"} onSubmit={headerMessageHandleSubmit(onHeaderMessageSubmit)}>
                                <InputItem form={formHeaderMessage} name={HEADER_MESSAGE.ENGLISH} title="English" placeholder="Enter message in english..." />
                                <InputItem form={formHeaderMessage} name={HEADER_MESSAGE.SPANISH} title="Spanish" placeholder="Enter message in spanish..." />
                                <InputItem form={formHeaderMessage} name={HEADER_MESSAGE.RUSSIAN} title="Russian" placeholder="Enter message in russian..." />
                                <Button
                                    sx={{
                                        mx: "auto",
                                        display: "block",
                                        my: 2,
                                        py: 1,
                                        px: 3,
                                        color: "#fff",
                                        bgcolor: "#E77D25",
                                        borderRadius: 1,
                                        ":disabled": { color: "#fff" },
                                    }}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Box>
                        </Box>
                        <Box>
                            <Button sx={{ my: 2, p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, ":disabled": { color: "#fff" } }} disabled>
                                Header description
                            </Button>
                            <Box component={"form"} onSubmit={headerDescriptionHandleSubmit(onHeaderDescriptionSubmit)}>
                                <InputItem
                                    form={formHeaderDescription}
                                    name={HEADER_MESSAGE.ENGLISH}
                                    title="English"
                                    placeholder="Enter message in english..."
                                />
                                <InputItem
                                    form={formHeaderDescription}
                                    name={HEADER_MESSAGE.SPANISH}
                                    title="Spanish"
                                    placeholder="Enter message in spanish..."
                                />
                                <InputItem
                                    form={formHeaderDescription}
                                    name={HEADER_MESSAGE.RUSSIAN}
                                    title="Russian"
                                    placeholder="Enter message in russian..."
                                />
                                <Button
                                    sx={{
                                        mx: "auto",
                                        display: "block",
                                        my: 2,
                                        py: 1,
                                        px: 3,
                                        color: "#fff",
                                        bgcolor: "#E77D25",
                                        borderRadius: 1,
                                        ":disabled": { color: "#fff" },
                                    }}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Box>
                        </Box>
                        <Box>
                            <Button sx={{ my: 2, p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, ":disabled": { color: "#fff" } }} disabled>
                                Above talk title
                            </Button>
                            <Box component={"form"} onSubmit={aboveTalkTitleHandleSubmit(onAboveTalkTitleSubmit)}>
                                <InputItem form={formAboveTalkTitle} name={HEADER_MESSAGE.ENGLISH} title="English" placeholder="Enter message in english..." />
                                <InputItem form={formAboveTalkTitle} name={HEADER_MESSAGE.SPANISH} title="Spanish" placeholder="Enter message in spanish..." />
                                <InputItem form={formAboveTalkTitle} name={HEADER_MESSAGE.RUSSIAN} title="Russian" placeholder="Enter message in russian..." />
                                <Button
                                    sx={{
                                        mx: "auto",
                                        display: "block",
                                        my: 2,
                                        py: 1,
                                        px: 3,
                                        color: "#fff",
                                        bgcolor: "#E77D25",
                                        borderRadius: 1,
                                        ":disabled": { color: "#fff" },
                                    }}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Grid2>
                <Grid2 size={{ xs: 1, sm: 6 }}>
                    <Box>
                        <Typography sx={{ p: 2, bgcolor: "#E77D25", color: "#fff", borderRadius: 1 }}>Resource Messages</Typography>
                        <Box>
                            <Button sx={{ my: 2, p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, ":disabled": { color: "#fff" } }} disabled>
                                Resource talk title
                            </Button>
                            <Box component={"form"} onSubmit={formResourceTalkTitleHandleSubmit(onFormResourceTalkTitleSubmit)}>
                                <InputItem
                                    form={formResourceTalkTitle}
                                    name={HEADER_MESSAGE.ENGLISH}
                                    title="English"
                                    placeholder="Enter message in english..."
                                />
                                <InputItem
                                    form={formResourceTalkTitle}
                                    name={HEADER_MESSAGE.SPANISH}
                                    title="Spanish"
                                    placeholder="Enter message in spanish..."
                                />
                                <InputItem
                                    form={formResourceTalkTitle}
                                    name={HEADER_MESSAGE.RUSSIAN}
                                    title="Russian"
                                    placeholder="Enter message in russian..."
                                />
                                <Button
                                    sx={{
                                        mx: "auto",
                                        display: "block",
                                        my: 2,
                                        py: 1,
                                        px: 3,
                                        color: "#fff",
                                        bgcolor: "#E77D25",
                                        borderRadius: 1,
                                        ":disabled": { color: "#fff" },
                                    }}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Box>
                        </Box>
                        <Box>
                            <Button sx={{ my: 2, p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, ":disabled": { color: "#fff" } }} disabled>
                                Above talk title
                            </Button>
                            <Box component={"form"} onSubmit={formResourceMessagesAboveTalkTitleHandleSubmit(onFormResourceMessagesAboveTalkTitleSubmit)}>
                                <InputItem
                                    form={formResourceMessagesAboveTalkTitle}
                                    name={HEADER_MESSAGE.ENGLISH}
                                    title="English"
                                    placeholder="Enter message in english..."
                                />
                                <InputItem
                                    form={formResourceMessagesAboveTalkTitle}
                                    name={HEADER_MESSAGE.SPANISH}
                                    title="Spanish"
                                    placeholder="Enter message in spanish..."
                                />
                                <InputItem
                                    form={formResourceMessagesAboveTalkTitle}
                                    name={HEADER_MESSAGE.RUSSIAN}
                                    title="Russian"
                                    placeholder="Enter message in russian..."
                                />
                                <Button
                                    sx={{
                                        mx: "auto",
                                        display: "block",
                                        my: 2,
                                        py: 1,
                                        px: 3,
                                        color: "#fff",
                                        bgcolor: "#E77D25",
                                        borderRadius: 1,
                                        ":disabled": { color: "#fff" },
                                    }}
                                    type="submit"
                                >
                                    Save
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Grid2>
            </Grid2>
        </Box>
    );
};

export default Messages;

Messages.showLayout = false;
