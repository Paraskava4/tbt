import React, { useEffect, useState, useRef, useMemo } from "react";
import { Autocomplete, Box, Button, Checkbox, FormLabel, Grid2, IconButton, Switch, TextField, Tooltip, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { actions } from "@/redux/store";
import { Controller, useForm } from "react-hook-form";
import { defaultCreateUpdateTalks } from "@/utils/constants/api/defaultValue";
import { API } from "@/utils/constants/api/schemas";
import CommonModal from "@/components/commonModal/commonModal";
import { ErrorMessage, InputItem, Label } from "@/components/forms";
import { isStatusInclude } from "@/utils/validation/response";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { useGetCategoriesByLanguageQuery, useGetLanguageDataQuery, useGetLibrariesByLanguageQuery, useGetTagsByLanguageQuery } from "@/pages/api/language";
import { isValidArray } from "@/utils/validation/array";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { ClassicEditor, Bold, Essentials, Italic, Mention, Paragraph, Undo, DecoupledEditor } from "ckeditor5";
import "ckeditor5/ckeditor5.css";
import Image from "next/image";
import imagePlaceholder from "@/assets/cardImagePlaceholder.png";
import CommonDatePicker from "@/components/forms/datePicker";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { useAddTalkWithLanguageMutation, useCreateTalksDataMutation, useGetTalkDataByVersionsIdQuery, useUpdateTalksDataMutation } from "@/pages/api/talks";
import { prepareFormData } from "@/utils/constants/api/formData";
import { useSearchParams } from "next/navigation";
import "react-quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import AddIcon from "@mui/icons-material/Add";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

type Props = {};

const { TALKS_CREATE_UPDATE } = API.ADMIN;
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;
const TalksCreateEdit = (props: Props) => {
    const [languageData, setLanguageData] = useState([]);
    const [librariesData, setLibrariesData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);
    const [scheduleDate, isScheduleDate] = useState(false);
    const [tagsData, setTagsData] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false); // Track submission state
    const [talkDataByVersionsId, setTalkDataByVersionsId]: any = useState([]);
    const dispatch = useDispatch();
    const messages = useMessages();
    const { open, data } = useSelector((state: any) => state?.modal?.talksCreateEdit);
    const directSelect = useSelector((state: any) => state?.create_to_direct_select);
    const userId = useSessionStorage("userid");
    const isEditable = data?.data?._id;
    const isVersionCheck = data?.data?.versionCheck;
    const { data: languageRes } = useGetLanguageDataQuery({ userId: userId }, { skip: !userId, refetchOnFocus: true, refetchOnMountOrArgChange: true });

    const [CreateTalksReq] = useCreateTalksDataMutation();
    const [UpdateTalksReq] = useUpdateTalksDataMutation();
    const [createTalksWithSuperiorIdReq] = useAddTalkWithLanguageMutation();
    const searchParams = useSearchParams();
    const superiorId = searchParams.get("sid");
    const { data: getTalkDataByVersionsIdRes } = useGetTalkDataByVersionsIdQuery(
        { versionId: isEditable },
        { skip: !isVersionCheck, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );
    const form = useForm({
        defaultValues: defaultCreateUpdateTalks as any,
        resolver: yupResolver(Validation.TALK_CREATE_UPDATE(messages, isEditable, scheduleDate)),
    });

    const {
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors },
    } = form;

    const {
        data: librariesByLanguageRes,
        refetch: refetchLibraries,
        isLoading: isLoadingLibraries,
    } = useGetLibrariesByLanguageQuery(
        { userId: userId, language: watch()?.language?.label },
        { skip: !userId || !watch()?.language?.label, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );

    const {
        data: categoriesByLanguageRes,
        refetch: refetchCategories,
        isLoading: isLoadingCategories,
    } = useGetCategoriesByLanguageQuery(
        { userId: userId, language: watch()?.language?.label },
        { skip: !userId || !watch()?.language?.label, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );

    const {
        data: tagsByLanguageRes,
        refetch: refetchTags,
        isLoading: isLoadingTags,
    } = useGetTagsByLanguageQuery(
        { userId: userId, language: watch()?.language?.label },
        { skip: !userId || !watch()?.language?.label, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );

    useEffect(() => {
        !isStatusInclude(languageRes?.status);
        const languageLabelAndValue = languageRes?.data?.map((languageItem: any) => ({ value: languageItem?._id, label: languageItem?.name }));
        setLanguageData(languageLabelAndValue);
    }, [languageRes]);

    useEffect(() => {
        !isStatusInclude(librariesByLanguageRes?.status);
        const librariesLabelAndValue = librariesByLanguageRes?.data?.map((languageItem: any) => ({ value: languageItem?._id, label: languageItem?.name }));
        setLibrariesData(librariesLabelAndValue);
    }, [librariesByLanguageRes]);

    useEffect(() => {
        if (isStatusInclude(categoriesByLanguageRes?.status)) {
            const categoriesLabelAndValue = categoriesByLanguageRes?.data?.map((languageItem: any) => ({
                value: languageItem?._id,
                label: languageItem?.name,
            }));

            setCategoriesData(categoriesLabelAndValue);

            // const currentCategories = watch()?.[TALKS_CREATE_UPDATE.CATEGORY] || [];

            // if (directSelect?.category?.data?._id) {
            //     refetchCategories();
            //     const newCategory = {
            //         value: directSelect.category.data._id,
            //         label: directSelect.category.data.name,
            //     };
            //     // console.log("newCategory", newCategory);

            //     const isAlreadyAdded = categoriesLabelAndValue.some((cat: any) => cat.value === newCategory.value);
            //     console.log("isAlreadyAdded", isAlreadyAdded, newCategory);

            //     if (isAlreadyAdded) {
            //         const updatedCategories = [...currentCategories, newCategory];
            //         setValue(TALKS_CREATE_UPDATE.CATEGORY, updatedCategories);
            //     }
            // }
        }
    }, [categoriesByLanguageRes, directSelect, isLoadingCategories, setValue]);

    useEffect(() => {
        !isStatusInclude(tagsByLanguageRes?.status);
        const tagsLabelAndValue = tagsByLanguageRes?.data?.map((languageItem: any) => ({ value: languageItem?._id, label: languageItem?.name }));
        setTagsData(tagsLabelAndValue);
    }, [tagsByLanguageRes]);

    useEffect(() => {
        !isStatusInclude(getTalkDataByVersionsIdRes?.status);
        setTalkDataByVersionsId(getTalkDataByVersionsIdRes?.data);
    }, [getTalkDataByVersionsIdRes]);

    useEffect(() => {
        if (isEditable && !isVersionCheck) {
            setValue(TALKS_CREATE_UPDATE.TITLE, data?.data?.title);
            const scheduleDate: any = data?.data?.scheduleDate ? new Date(data?.data?.scheduleDate) : "";
            setValue(TALKS_CREATE_UPDATE.SCHEDULE_DATE, scheduleDate);
            setValue(TALKS_CREATE_UPDATE.DESCRIPTION, data?.data?.description);
            scheduleDate && isScheduleDate(true);
        }
    }, [isEditable, isVersionCheck]);

    useEffect(() => {
        if (isVersionCheck) {
            setValue(TALKS_CREATE_UPDATE.TITLE, talkDataByVersionsId?.title);
            const scheduleDate: any = talkDataByVersionsId?.scheduleDate ? new Date(talkDataByVersionsId?.scheduleDate) : "";
            setValue(TALKS_CREATE_UPDATE.SCHEDULE_DATE, scheduleDate);
            setValue(TALKS_CREATE_UPDATE.DESCRIPTION, talkDataByVersionsId?.description);
            scheduleDate && isScheduleDate(true);
        }
    }, [isVersionCheck, talkDataByVersionsId]);

    useEffect(() => {
        const languageDataFind = languageData?.find(
            (languageDataItem: any) =>
                languageDataItem?.label === data?.data?.[TALKS_CREATE_UPDATE.LANGUAGE] ||
                languageDataItem?.label === talkDataByVersionsId?.[TALKS_CREATE_UPDATE.LANGUAGE]
        );
        const currentLanguageValue = control._defaultValues?.[TALKS_CREATE_UPDATE.LANGUAGE];

        if (languageDataFind !== currentLanguageValue) {
            setValue(TALKS_CREATE_UPDATE.LANGUAGE, languageDataFind);
        }
    }, [languageData, talkDataByVersionsId, data, setValue, control]);

    useEffect(() => {
        const libraryDataFind = librariesData?.filter(
            (libraryDataItem: any, idx) =>
                talkDataByVersionsId?.libraryId?.includes(libraryDataItem?.value) || data?.data?.libraryId?.includes(libraryDataItem?.label)
        );

        const categoriesDataFind = categoriesData.filter(
            (categoriesDataItem: any) =>
                talkDataByVersionsId?.categoryId?.includes(categoriesDataItem?.value) || data?.data?.categoryId?.includes(categoriesDataItem?.label)
        );

        const tagsDataFind = tagsData?.filter(
            (tagsDataItem: any, idx) => talkDataByVersionsId?.tagId?.includes(tagsDataItem?.value) || data?.data?.tagId?.includes(tagsDataItem?.label)
        );

        setValue(TALKS_CREATE_UPDATE.LIBRARY, libraryDataFind);
        // setValue(TALKS_CREATE_UPDATE.TAG, tagsDataFind);

        if (directSelect?.category?.data?._id) {
            refetchCategories();
            const newCategory = {
                value: directSelect.category.data._id,
                label: directSelect.category.data.name,
            };
            const updatedCategories = [...categoriesDataFind, newCategory];
            setValue(TALKS_CREATE_UPDATE.CATEGORY, updatedCategories);
        } else {
            setValue(TALKS_CREATE_UPDATE.CATEGORY, categoriesDataFind);
        }

        if (directSelect?.library?.data?._id) {
            refetchLibraries();
            const newLibrary = {
                value: directSelect.library.data._id,
                label: directSelect.library.data.name,
            };
            const updatedLibraries = [...libraryDataFind, newLibrary];
            setValue(TALKS_CREATE_UPDATE.LIBRARY, updatedLibraries);
        } else {
            setValue(TALKS_CREATE_UPDATE.LIBRARY, libraryDataFind);
        }
        console.log("directSelect", directSelect);

        if (directSelect?.tag?.data?._id) {
            refetchTags();
            const newTag = {
                value: directSelect.tag.data._id,
                label: directSelect.tag.data.name,
            };
            const updatedTag = [...tagsDataFind, newTag];
            setValue(TALKS_CREATE_UPDATE.TAG, updatedTag);
        } else {
            setValue(TALKS_CREATE_UPDATE.TAG, tagsDataFind);
        }
    }, [talkDataByVersionsId, isVersionCheck, isEditable, librariesData, categoriesData, tagsData, languageData, directSelect]);

    const handleClose = () => {
        actions.create_to_direct_select.category({});
        actions.create_to_direct_select.library({});
        actions.create_to_direct_select.tag({});
        dispatch(actions.modal.closeTalksCreateEdit());
    };

    function convertToISO(dateString: any) {
        const date = new Date(dateString);
        const isoDate = date.toISOString();
        return isoDate;
    }

    const onSubmit = async (talksData: any) => {
        if (isSubmitting) return; // Prevent multiple submissions
        setIsSubmitting(true); // Disable button during submission

        try {
            const libraryIdInArray = JSON.stringify(talksData?.[TALKS_CREATE_UPDATE.LIBRARY]?.map((talksDataItem: any) => talksDataItem?.value) || []);
            const categoryIdInArray = JSON.stringify(talksData?.[TALKS_CREATE_UPDATE.CATEGORY]?.map((talksDataItem: any) => talksDataItem?.value) || []);
            const tagIdInArray = JSON.stringify(talksData?.[TALKS_CREATE_UPDATE.TAG]?.map((talksDataItem: any) => talksDataItem?.value) || []);
            const senDataApi = {
                libraryId: libraryIdInArray,
                categoryId: categoryIdInArray,
                tagId: tagIdInArray,
                languageId: talksData?.[TALKS_CREATE_UPDATE.LANGUAGE]?.label,
                scheduleDate: talksData?.[TALKS_CREATE_UPDATE.SCHEDULE_DATE] ? convertToISO(talksData?.[TALKS_CREATE_UPDATE.SCHEDULE_DATE]) : "",
                userId: userId,
                image: talksData?.[TALKS_CREATE_UPDATE.IMAGE],
                title: talksData?.[TALKS_CREATE_UPDATE.TITLE],
                description: talksData?.[TALKS_CREATE_UPDATE.DESCRIPTION],
            };

            let response;
            if (isVersionCheck) {
                // Handle version check cases (update or create with superiorId)
                response = isEditable
                    ? await UpdateTalksReq(prepareFormData({ ...senDataApi, talksId: data?.data?.talkId, superiorId: superiorId }))
                    : await createTalksWithSuperiorIdReq(prepareFormData({ ...senDataApi, superiorId: superiorId }));
            } else if (isEditable) {
                // Handle update cases (with or without superiorId)
                response = await UpdateTalksReq(prepareFormData({ ...senDataApi, talksId: isEditable, superiorId: superiorId || undefined }));
            } else {
                // Handle create cases (with or without superiorId)
                response = superiorId
                    ? await createTalksWithSuperiorIdReq(prepareFormData({ ...senDataApi, superiorId }))
                    : await CreateTalksReq(prepareFormData({ ...senDataApi }));
            }

            if (isStatusInclude(response?.data?.status)) {
                handleClose();
            }
        } catch (error) {
            console.error("Submission error:", error);
        } finally {
            setIsSubmitting(false); // Re-enable button after submission
        }
    };

    const [state, setState] = React.useState({ value: null });
    const handleChange = (value: any) => {
        setState({ value });
    };

    const modules = useMemo(
        () => ({
            toolbar: {
                container: [
                    ["bold", "italic", "underline", "strike", "blockquote", "code-block", "link", "image", "video", "formula"],

                    [
                        { header: 1 },
                        { header: 2 },
                        { list: "ordered" },
                        { list: "bullet" },
                        { list: "check" },
                        { script: "sub" },
                        { script: "super" },
                        { indent: "-1" },
                        { indent: "+1" },
                        { direction: "rtl" },
                        { size: ["small", false, "large", "huge"] },
                        { header: [1, 2, 3, 4, 5, 6, false] },
                        { color: [] },
                        { background: [] },
                        { font: [] },
                        { align: [] },
                        "clean",
                    ],
                ],

                history: {
                    delay: 500,
                    maxStack: 100,
                    userOnly: true,
                },
            },
        }),
        []
    );

    const handleOpenAddUpdateCategory = (data: any) => actions.modal.openCategoryCreateEdit({ ...{ data, directAddCategory: true }, open: true });
    const handleOpenAddFeaturedTalk = (data: any) => actions.modal.openLibraryCreateEdit({ ...{ data, directAddLibrary: true }, open: true });
    const handleOpenAddUpdateTag = (data: any) => actions.modal.openTagsCreateEdit({ ...{ data, directAddTag: true }, open: true });

    return (
        <CommonModal
            open={open}
            onClose={handleClose}
            width="lg"
            title={
                isVersionCheck ? `Version ${talkDataByVersionsId?.version}, ${talkDataByVersionsId?.versionDate}` : isEditable ? `Update Talks` : `Create Talks`
            }
        >
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <Grid2 container spacing={2} columns={{ xs: 12 }}>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        <Label title="language" />
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.LANGUAGE}
                            render={({ field: { onChange, value } }: any) => (
                                <Autocomplete
                                    disablePortal
                                    options={languageData}
                                    value={value}
                                    renderInput={(params) => <TextField {...params} />}
                                    onChange={(e, newValue) => {
                                        onChange(newValue);
                                    }}
                                    disabled={isVersionCheck ? true : false}
                                />
                            )}
                        />
                        {/* {<ErrorMessage error={(errors as any)?.[TALKS_CREATE_UPDATE.LANGUAGE]?.name} />} */}
                        {<ErrorMessage error={(errors as any)?.[TALKS_CREATE_UPDATE.LANGUAGE]?.value} />}
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        {/* <Label title="Library" /> */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Label title="Library" />
                            {/* <Tooltip title="Add Library">
                                <IconButton onClick={() => handleOpenAddFeaturedTalk(watch())} sx={{ p: 0, m: 0 }}>
                                    <AddIcon />
                                </IconButton>
                            </Tooltip> */}
                        </Box>
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.LIBRARY}
                            render={({ field: { onChange, value } }: any) => {
                                return (
                                    <Autocomplete
                                        disablePortal
                                        options={isValidArray(librariesData) ? librariesData : []}
                                        onChange={(e, newValue) => {
                                            onChange(newValue);
                                        }}
                                        value={value || []}
                                        renderInput={(params) => <TextField {...params} />}
                                        isOptionEqualToValue={(option, value) => option.value === (value?.value || value)}
                                        renderOption={(props, option, { selected }) => {
                                            const { key, ...optionProps } = props;
                                            return (
                                                <li key={key} {...optionProps}>
                                                    <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={selected} />
                                                    {option.label}
                                                </li>
                                            );
                                        }}
                                        multiple
                                        disabled={isVersionCheck ? true : false}
                                    />
                                );
                            }}
                        />
                        {<ErrorMessage error={errors?.[TALKS_CREATE_UPDATE.LIBRARY]} />}
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Label title="Category" />
                            <Tooltip title="Add Category">
                                <IconButton onClick={() => handleOpenAddUpdateCategory(watch())} sx={{ p: 0, m: 0 }}>
                                    <AddIcon />
                                </IconButton>
                            </Tooltip>
                        </Box>
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.CATEGORY}
                            render={({ field: { onChange, value } }: any) => (
                                <Autocomplete
                                    disablePortal
                                    options={isValidArray(categoriesData) ? categoriesData : []}
                                    onChange={(e, newValue) => {
                                        onChange(newValue);
                                    }}
                                    value={value || []}
                                    renderInput={(params) => <TextField {...params} />}
                                    isOptionEqualToValue={(option, value) => option.value === (value?.value || value)}
                                    renderOption={(props, option, { selected }) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <li key={key} {...optionProps}>
                                                <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={selected} />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    multiple
                                    disabled={isVersionCheck ? true : false}
                                />
                            )}
                        />
                        {<ErrorMessage error={errors?.[TALKS_CREATE_UPDATE.CATEGORY]} />}
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        {/* <Label title="Tag" /> */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Label title="Tag" />
                            <Tooltip title="Add Tag">
                                <IconButton onClick={() => handleOpenAddUpdateTag(watch())} sx={{ p: 0, m: 0 }}>
                                    <AddIcon />
                                </IconButton>
                            </Tooltip>
                        </Box>
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.TAG}
                            render={({ field: { onChange, value } }: any) => (
                                <Autocomplete
                                    options={isValidArray(tagsData) ? tagsData : []}
                                    disablePortal
                                    onChange={(e, newValue) => {
                                        onChange(newValue);
                                    }}
                                    value={value || []}
                                    renderInput={(params) => <TextField {...params} />}
                                    isOptionEqualToValue={(option, value) => option.value === (value?.value || value)}
                                    renderOption={(props, option, { selected }) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <li key={key} {...optionProps}>
                                                <Checkbox icon={icon} checkedIcon={checkedIcon} style={{ marginRight: 8 }} checked={selected} />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    multiple
                                    disabled={isVersionCheck ? true : false}
                                />
                            )}
                        />
                        {<ErrorMessage error={errors?.[TALKS_CREATE_UPDATE.TAG]} />}
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        <InputItem form={form} name={TALKS_CREATE_UPDATE.TITLE} disabled={isVersionCheck ? true : false} />
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex" }}>
                                <Label title="Schedule Date" />
                                <label style={{ fontSize: "12px", marginTop: "2px", marginLeft: "5px", fontStyle: "italic" }} htmlFor="Schedule_checkbox">
                                    {"( Do you want to schedule this talk for publish ? )"}
                                </label>
                            </Box>
                            <Box>
                                <input
                                    type="checkbox"
                                    id="Schedule_checkbox"
                                    onChange={(e: any) => {
                                        isScheduleDate(e.target.checked);
                                    }}
                                    checked={scheduleDate}
                                    disabled={isVersionCheck ? true : false}
                                />
                            </Box>
                        </Box>
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.SCHEDULE_DATE}
                            render={({ field: { value, onChange } }) => {
                                return (
                                    <Box>
                                        <CommonDatePicker
                                            value={value || null}
                                            format="MM/dd/yyyy"
                                            views={["year", "month", "day"]}
                                            onChange={(date: any) => {
                                                onChange(date);
                                            }}
                                            sx={{ width: "100%" }}
                                            // minDate={new Date() + 1}
                                            // disabled={!scheduleDate}
                                            minDate={new Date().setDate(new Date().getDate() + 1)}
                                            disabled={!scheduleDate ? true : isVersionCheck ? true : false}
                                        />
                                        {<ErrorMessage error={errors?.[TALKS_CREATE_UPDATE.SCHEDULE_DATE]} />}
                                    </Box>
                                );
                            }}
                        />
                    </Grid2>
                    <Grid2 size={{ xs: 12 }} height={"250px"}>
                        {/* <InputItem form={form} name={TALKS_CREATE_UPDATE.DESCRIPTION} rows={6} multiline disabled={isVersionCheck ? true : false} /> */}
                        <Label title="Description" />
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.DESCRIPTION}
                            render={({ field: { onChange, value } }: any) => {
                                return (
                                    <>
                                        <ReactQuill
                                            theme="snow"
                                            value={value}
                                            onChange={onChange}
                                            style={{ height: "calc(100% - 105px)" }}
                                            className="react_quill"
                                            modules={modules}
                                            readOnly={isVersionCheck ? true : false}
                                        />
                                    </>
                                );
                            }}
                        />
                    </Grid2>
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
                            {talkDataByVersionsId?.image ? (
                                <Image
                                    src={
                                        typeof talkDataByVersionsId?.image === "string" && !watch().image
                                            ? talkDataByVersionsId?.image
                                            : (watch() as any)?.image instanceof File
                                            ? URL.createObjectURL((watch() as any)?.image)
                                            : imagePlaceholder
                                    }
                                    alt="Selected"
                                    width={200}
                                    height={190}
                                    style={{ objectFit: "contain" }}
                                />
                            ) : (
                                <Image
                                    src={
                                        typeof data?.data?.image === "string" && !watch().image
                                            ? data?.data?.image
                                            : (watch() as any)?.image instanceof File
                                            ? URL.createObjectURL((watch() as any)?.image)
                                            : imagePlaceholder
                                    }
                                    alt="Selected"
                                    width={200}
                                    height={190}
                                    style={{ objectFit: "contain" }}
                                />
                            )}
                        </FormLabel>
                        <Controller
                            control={control}
                            name={TALKS_CREATE_UPDATE.IMAGE}
                            render={({ field: { onChange, value } }) => (
                                <TextField
                                    id="photoInput"
                                    type="file"
                                    onChange={(e) => {
                                        onChange((e as any)?.target?.files?.[0]);
                                    }}
                                    fullWidth
                                    sx={{ display: "none" }}
                                    inputProps={{ accept: "image/*" }}
                                    disabled={isVersionCheck ? true : false}
                                />
                            )}
                        />
                        <ErrorMessage error={errors?.[TALKS_CREATE_UPDATE.IMAGE]} />
                    </Grid2>
                </Grid2>
                {/* {!isVersionCheck && ( */}
                <Button
                    type="submit"
                    sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}
                    // disabled={isVersionCheck ? true : false}
                >
                    {/* {isEditable ? `Update` : `Create`} */}
                    {isVersionCheck ? `Update Version` : isEditable ? `Update` : `Create`}
                </Button>
                {/* )} */}
            </Box>
        </CommonModal>
    );
};

export default TalksCreateEdit;
