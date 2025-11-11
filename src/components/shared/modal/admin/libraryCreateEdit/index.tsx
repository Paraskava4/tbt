import CommonModal from "@/components/commonModal/commonModal";
import { ErrorMessage, InputItem, Label } from "@/components/forms";
import { useCreateLibraryDataMutation, useUpdateLibraryDataMutation } from "@/pages/api/librarydata";
import { actions } from "@/redux/store";
import { defaultCreateUpdateLibrary } from "@/utils/constants/api/defaultValue";
import { prepareFormData } from "@/utils/constants/api/formData";
import { API } from "@/utils/constants/api/schemas";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { Autocomplete, Box, Button, FormLabel, TextField } from "@mui/material";
import Image from "next/image";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import imagePlaceholder from "@/assets/cardImagePlaceholder.png";

type Props = {};

const { LIBRARY_CREATE_UPDATE } = API.ADMIN;

const LibraryCreateEdit = (props: Props) => {
    const dispatch = useDispatch();
    const userId = useSessionStorage("userid");
    const { open, data } = useSelector((state: any) => state?.modal?.libraryCreateEdit);
    const [createLibraryDataReq] = useCreateLibraryDataMutation();
    const [updateLibraryDataReq] = useUpdateLibraryDataMutation();

    console.log("data >>>>>:", data);

    const isEditable = data?.data?._id;
    const directCreateLibrary = data?.data;

    const messages = useMessages();

    const handleClose = () => {
        dispatch(actions.modal.closeLibraryCreateEdit());
    };

    const form = useForm({
        defaultValues: defaultCreateUpdateLibrary,
        resolver: yupResolver(Validation.LIBRARY_CREATE_UPDATE(messages)),
    });

    const {
        handleSubmit,
        control,
        setValue,
        formState: { errors },
        watch,
    } = form;

    const fetchImageAsFile = async (imageUrl: any) => {
        try {
            const response = await fetch(imageUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch image: ${response.statusText}`);
            }
            const blob = await response.blob(); // Convert the response into a Blob
            const fileName = imageUrl.split("/").pop(); // Extract the file name from the URL
            const file = new File([blob], fileName, { type: blob.type });
            return file;
        } catch (error) {
            console.error("Error fetching image:", error);
            return null; // Return null if there's an error
        }
    };

    useEffect(() => {
        if (directCreateLibrary) {
            setValue(LIBRARY_CREATE_UPDATE.NAME, directCreateLibrary?.[LIBRARY_CREATE_UPDATE.NAME]);
            setValue(LIBRARY_CREATE_UPDATE.LANGUAGE, directCreateLibrary?.[LIBRARY_CREATE_UPDATE.LANGUAGE]?.label);
        }
        if (!isEditable) return;
        setValue(LIBRARY_CREATE_UPDATE.NAME, data?.data?.[LIBRARY_CREATE_UPDATE.NAME]);
        setValue(LIBRARY_CREATE_UPDATE.LANGUAGE, data?.data?.[LIBRARY_CREATE_UPDATE.LANGUAGE]);
        if (data?.data?.[LIBRARY_CREATE_UPDATE.IMAGE]) {
            fetchImageAsFile(data?.data?.[LIBRARY_CREATE_UPDATE.IMAGE]).then((file) => {
                if (file) {
                    console.log("file >>>>:", file);
                    setValue(LIBRARY_CREATE_UPDATE.IMAGE, file);
                }
            });
        }
    }, [isEditable, directCreateLibrary]);

    const onSubmit = async (libraryData: any) => {
        console.log("libraryData >>>>>:", libraryData);
        const response: any = isEditable
            ? await updateLibraryDataReq(prepareFormData({ ...libraryData, userId: userId, id: isEditable }))
            : await createLibraryDataReq(prepareFormData({ ...libraryData, userId: userId }));
        if (isStatusInclude(response?.data?.status)) {
            if (data?.directAddLibrary) {
                actions.create_to_direct_select.library(response?.data?.data);
            }
            handleClose();
        }
    };

    const languageOptions = [
        { label: "en", value: "en" },
        { label: "es", value: "es" },
        { label: "ru", value: "ru" },
    ];

    console.log("errors >>>>>>:", errors, watch());

    return (
        <CommonModal open={open} onClose={handleClose} width="sm" title={isEditable ? `Update Library` : `Create Library`}>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{ mb: "10px" }}>
                    <InputItem form={form} name={LIBRARY_CREATE_UPDATE.NAME} />
                </Box>
                <Box sx={{ mb: "10px" }}>
                    <Label title="language" />
                    <Controller
                        control={control}
                        name={LIBRARY_CREATE_UPDATE.LANGUAGE}
                        render={({ field: { onChange, value } }: any) => (
                            <Autocomplete
                                disablePortal
                                disableClearable
                                options={languageOptions}
                                renderInput={(params) => <TextField {...params} />}
                                onChange={(e, newValue: any) => {
                                    onChange(newValue?.value);
                                }}
                                value={value}
                                disabled={directCreateLibrary?.[LIBRARY_CREATE_UPDATE.LANGUAGE]?.value}
                            />
                        )}
                    />
                </Box>
                <ErrorMessage error={errors?.[LIBRARY_CREATE_UPDATE.LANGUAGE]} />
                <Box>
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
                        }}
                    >
                        <Image
                            src={
                                typeof data?.data?.image === "string" && !watch().image
                                    ? data?.data?.image
                                    : watch().image instanceof File
                                    ? URL.createObjectURL((watch() as any)?.image)
                                    : imagePlaceholder
                            }
                            alt="Selected"
                            width={200}
                            height={200}
                            style={{ objectFit: "contain" }}
                        />
                    </FormLabel>
                </Box>
                <Controller
                    control={control}
                    name={LIBRARY_CREATE_UPDATE.IMAGE}
                    render={({ field: { onChange, value } }) => (
                        <TextField
                            id="photoInput"
                            type="file"
                            onChange={(e) => {
                                onChange((e as any)?.target?.files?.[0]);
                            }}
                            fullWidth
                            sx={{ display: "none" }}
                        />
                    )}
                />
                <ErrorMessage error={errors?.[LIBRARY_CREATE_UPDATE.IMAGE]} />
                <Button type="submit" sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                    {isEditable ? `Update` : `Create`}
                </Button>
            </Box>
        </CommonModal>
    );
};

export default LibraryCreateEdit;
