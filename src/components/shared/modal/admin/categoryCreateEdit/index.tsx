import CommonModal from "@/components/commonModal/commonModal";
import { ErrorMessage, InputItem, Label } from "@/components/forms";
import { useCreateCategoryDataMutation, useUpdateCategoryDataMutation } from "@/pages/api/category";
import { actions } from "@/redux/store";
import { defaultCreateUpdateCategory } from "@/utils/constants/api/defaultValue";
import { API } from "@/utils/constants/api/schemas";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, Box, Button, TextField } from "@mui/material";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

const { CATEGORY_CREATE_UPDATE } = API.ADMIN;

const CategoryCreateEdit = () => {
    const dispatch = useDispatch();
    const messages = useMessages();
    const userId = useSessionStorage("userid");

    const { open, data } = useSelector((state: any) => state?.modal?.categoryCreateEdit);
    const [createCategoryReq] = useCreateCategoryDataMutation();
    const [updateCategoryReq] = useUpdateCategoryDataMutation();

    const isEditable = data?.data?._id;
    const directCreateCategory = data?.data;

    console.log("directCreateCategory", directCreateCategory, data);

    const handleClose = () => {
        dispatch(actions.modal.closeCategoryCreateEdit());
    };

    const form = useForm({
        defaultValues: defaultCreateUpdateCategory,
        resolver: yupResolver(Validation.CATEGORY_CREATE_UPDATE(messages)),
    });

    const {
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = form;

    useEffect(() => {
        if (directCreateCategory) {
            setValue(CATEGORY_CREATE_UPDATE.NAME, directCreateCategory?.[CATEGORY_CREATE_UPDATE.NAME]);
            setValue(CATEGORY_CREATE_UPDATE.LANGUAGE, directCreateCategory?.[CATEGORY_CREATE_UPDATE.LANGUAGE]?.label);
        }
        if (!isEditable) return;

        setValue(CATEGORY_CREATE_UPDATE.NAME, data?.data?.[CATEGORY_CREATE_UPDATE.NAME]);
        setValue(CATEGORY_CREATE_UPDATE.LANGUAGE, data?.data?.[CATEGORY_CREATE_UPDATE.LANGUAGE]);
    }, [isEditable, directCreateCategory]);

    const onSubmit = async (categoryData: any) => {
        console.log(categoryData);
        const response = isEditable
            ? await updateCategoryReq({ ...categoryData, userId: userId, categoryId: isEditable })
            : await createCategoryReq({ ...categoryData, userId: userId });
        if (isStatusInclude(response?.data?.status)) {
            if (data?.directAddCategory) {
                actions.create_to_direct_select.category(response?.data?.data);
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
        <CommonModal open={open} onClose={handleClose} width="sm" title={isEditable ? `Update Category` : `Create Category`}>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <InputItem form={form} name={CATEGORY_CREATE_UPDATE.NAME} />
                <Label title="language" />
                <Controller
                    control={control}
                    name={CATEGORY_CREATE_UPDATE.LANGUAGE}
                    render={({ field: { onChange, value } }: any) => {
                        return (
                            <Autocomplete
                                disablePortal
                                options={languageOptions}
                                renderInput={(params) => <TextField {...params} />}
                                onChange={(e, newValue) => {
                                    onChange(newValue?.value);
                                }}
                                value={value}
                                disabled={directCreateCategory?.[CATEGORY_CREATE_UPDATE.LANGUAGE]?.value}
                            />
                        );
                    }}
                />
                <ErrorMessage error={errors?.[CATEGORY_CREATE_UPDATE.LANGUAGE]} />
                <Button type="submit" sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                    {isEditable ? `Update` : `Create`}
                </Button>
            </Box>
        </CommonModal>
    );
};

export default CategoryCreateEdit;
