import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { actions } from "@/redux/store";
import CommonModal from "@/components/commonModal/commonModal";
import { Box, Button, FormLabel, Grid2, TextField } from "@mui/material";
import { ErrorMessage, InputItem, Label } from "@/components/forms";
import { Controller, useForm } from "react-hook-form";
import { defaultProfile, defaultSendNotification } from "@/utils/constants/api/defaultValue";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { API } from "@/utils/constants/api/schemas";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import imagePlaceholder from "@/assets/cardImagePlaceholder.png";

import Image from "next/image";
import { useGetProfileQuery, useUpdateProfileMutation } from "@/pages/api/profile";
import { isStatusInclude } from "@/utils/validation/response";
import { prepareFormData } from "@/utils/constants/api/formData";
import { skip } from "node:test";

type Props = {};
const { PROFILE } = API.ADMIN;

const Profile = (props: Props) => {
    const [profileData, setProfileData]: any = useState({});
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.profile);
    const userId = useSessionStorage("userid");
    const messages = useMessages();
    const { data: getProfileData } = useGetProfileQuery({ userId: userId }, { skip: !userId });
    const [updateProfile] = useUpdateProfileMutation();

    const handleClose = () => {
        dispatch(actions.modal.closeProfile());
    };

    const form = useForm({
        defaultValues: defaultProfile,
        resolver: yupResolver(Validation.PROFILE(messages)),
    });

    const {
        handleSubmit,
        watch,
        control,
        formState: { errors },
        setValue,
    } = form;

    useEffect(() => {
        if (!isStatusInclude(getProfileData?.status)) return;
        setProfileData(getProfileData?.data?.[0]);
    }, [getProfileData]);

    useEffect(() => {
        if (!(profileData as any)?.userId) return;
        setValue(PROFILE?.FIRST_NAME, (profileData as any)?.[PROFILE?.FIRST_NAME]);
        setValue(PROFILE?.LAST_NAME, (profileData as any)?.[PROFILE?.LAST_NAME]);
    }, [profileData]);

    console.log("profileData >>>>>:", profileData);

    const onSubmit = async (formData: any) => {
        console.log("formData", { ...formData, userId: userId });
        const response = await updateProfile(prepareFormData({ ...formData, userId: userId }));
        console.log("response >>>>>>:", response);
    };

    return (
        <CommonModal open={open} onClose={handleClose} width={"sm"} title="Profile">
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{ mb: "10px" }}>
                    <InputItem form={form} name={PROFILE?.FIRST_NAME} title="first name" />
                </Box>
                <Box sx={{ mb: "10px" }}>
                    <InputItem form={form} name={PROFILE?.LAST_NAME} title="last name" />
                </Box>
                <Grid2 size={{ xs: 12 }}>
                    <Label title="Image" />
                    <FormLabel
                        htmlFor="photoInput"
                        className="header-image"
                        sx={{
                            width: { xs: "100%" },
                            height: "200px",
                            border: "1px solid #E4E4E4",
                            borderRadius: "4px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Image
                            src={
                                typeof profileData?.image === "string" && !watch().image
                                    ? profileData?.image
                                    : (watch() as any)?.image instanceof File
                                    ? URL.createObjectURL((watch() as any)?.image)
                                    : imagePlaceholder // Fallback to empty string if no valid image is found
                            }
                            alt="Selected"
                            width={200}
                            height={190}
                            style={{ objectFit: "contain" }}
                        />
                    </FormLabel>
                    <Controller
                        control={control}
                        name={PROFILE.IMAGE}
                        render={({ field: { onChange, value } }) => (
                            <TextField
                                id="photoInput"
                                type="file"
                                onChange={(e: any) => {
                                    onChange(e?.target?.files?.[0]);
                                }}
                                fullWidth
                                sx={{ display: "none" }}
                                inputProps={{ accept: "image/*" }}
                            />
                        )}
                    />
                </Grid2>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "right", mt: 2 }}>
                    <Button type="button" onClick={handleClose} sx={{ p: 1.5, display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                        Close
                    </Button>
                    <Button type="submit" sx={{ p: 1.5, display: "block", color: "#fff", bgcolor: "#2E3252", borderRadius: 1 }}>
                        Submit
                    </Button>
                </Box>
            </Box>
        </CommonModal>
    );
};

export default Profile;
