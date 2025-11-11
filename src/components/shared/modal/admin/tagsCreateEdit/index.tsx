import React, { useEffect } from "react";
import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { actions } from "@/redux/store";
import { Controller, useForm } from "react-hook-form";
import { defaultCreateUpdateTags } from "@/utils/constants/api/defaultValue";
import { API } from "@/utils/constants/api/schemas";
import CommonModal from "@/components/commonModal/commonModal";
import { ErrorMessage, InputItem, Label } from "@/components/forms";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { Validation, useMessages } from "@/utils/validation/validation";
import { useCreateTagDataMutation, useUpdateTagDataMutation } from "@/pages/api/tag";
import { yupResolver } from "@hookform/resolvers/yup";
import { isStatusInclude } from "@/utils/validation/response";

const { TAGS_CREATE_UPDATE } = API.ADMIN;

const TagsCreateEdit = () => {
    const dispatch = useDispatch();
    const messages = useMessages();
    const userId = useSessionStorage("userid");

    const { open, data } = useSelector((state: any) => state?.modal?.tagsCreateEdit);
    const [createCategoryReq] = useCreateTagDataMutation();
    const [updateCategoryReq] = useUpdateTagDataMutation();

    console.log("data >>>>>:", data);

    const isEditable = data?.data?._id;
    const directCreateAdd = data?.data;

    const handleClose = () => {
        dispatch(actions.modal.closeTagsCreateEdit());
    };

    const form = useForm({
        defaultValues: defaultCreateUpdateTags,
        resolver: yupResolver(Validation.TAGS_CREATE_UPDATE(messages)),
    });

    const {
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = form;

    useEffect(() => {
        if (directCreateAdd) {
            setValue(TAGS_CREATE_UPDATE.NAME, directCreateAdd?.[TAGS_CREATE_UPDATE.NAME]);
            setValue(TAGS_CREATE_UPDATE.LANGUAGE, directCreateAdd?.[TAGS_CREATE_UPDATE.LANGUAGE]?.label);
        }
        if (!isEditable) return;
        setValue(TAGS_CREATE_UPDATE.NAME, data?.data?.[TAGS_CREATE_UPDATE.NAME]);
        setValue(TAGS_CREATE_UPDATE.LANGUAGE, data?.data?.[TAGS_CREATE_UPDATE.LANGUAGE]);
    }, [isEditable, directCreateAdd]);

    const onSubmit = async (tagsData: any) => {
        console.log(tagsData);
        const response = isEditable
            ? await updateCategoryReq({ ...tagsData, userId: userId, tagId: isEditable })
            : await createCategoryReq({ ...tagsData, userId: userId });
        if (isStatusInclude(response?.data?.status)) {
            if (data?.directAddTag) {
                actions.create_to_direct_select.tag(response?.data?.data);
            }
            handleClose();
        }
    };

    const languageOptions = [
        { label: "en", value: "en" },
        { label: "es", value: "es" },
        { label: "ru", value: "ru" },
    ];

    return (
        <CommonModal open={open} onClose={handleClose} width="sm" title={isEditable ? `Update Tags` : `Create Tags`}>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <InputItem form={form} name={TAGS_CREATE_UPDATE.NAME} />
                <Label title="language" />
                <Controller
                    control={control}
                    name={TAGS_CREATE_UPDATE.LANGUAGE}
                    render={({ field: { onChange, value } }: any) => (
                        <Autocomplete
                            disablePortal
                            options={languageOptions}
                            renderInput={(params) => <TextField {...params} />}
                            onChange={(e, newValue) => {
                                onChange(newValue?.value);
                            }}
                            value={value}
                            disabled={directCreateAdd?.[TAGS_CREATE_UPDATE.LANGUAGE]?.value}
                        />
                    )}
                />
                <ErrorMessage error={errors?.[TAGS_CREATE_UPDATE.LANGUAGE]} />
                <Button type="submit" sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                    {isEditable ? `Update` : `Create`}
                </Button>
            </Box>
        </CommonModal>
    );
};

export default TagsCreateEdit;
