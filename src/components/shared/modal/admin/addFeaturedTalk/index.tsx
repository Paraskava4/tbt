import React, { useEffect, useMemo, useState } from "react";
import CommonModal from "@/components/commonModal/commonModal";
import { actions } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Validation, useMessages } from "@/utils/validation/validation";
import { defaultAddFeaturedTalk, defaultSendNotification } from "@/utils/constants/api/defaultValue";
import { Box, Button } from "@mui/material";
import { API } from "@/utils/constants/api/schemas";
import { useCreateFeaturedTalksMutation, useGetScheduledFeaturedTalkQuery, useGetTalkListQuery, useSeduleFeatureTalkMutation } from "@/pages/api/homeFeatured";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { isValidArray } from "@/utils/validation/array";
import SearchInput, { SearchNames } from "@/components/shared/search";
import { useCreateResourceTalkMutation } from "@/pages/api/resourceTalks";
import { IOSSwitch } from "@/components/shared/switch";
import CommonDatePicker from "@/components/forms/datePicker";
import { ErrorMessage, InputItem, Label } from "@/components/forms";

type Props = {};

const { Add_FEATURED_TALK } = API.ADMIN;

const AddFeaturedTalk = (props: Props) => {
    const [talkListData, setTalkListData] = useState([]);
    const [searchText, setSearchText] = useState("");
    // const [isHideShow, setIsHideShow] = useState(false);
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.addFeaturedTalk);
    const messages = useMessages();
    const userId = useSessionStorage("userid");
    const { data: getTalkListRes } = useGetTalkListQuery({ userId: userId }, { skip: !userId });

    const { data: searchFeaturedTalkListData } = useSelector((state: any) => state?.search?.featuredTalkList);
    const [addFeaturedTalksReq] = useCreateFeaturedTalksMutation();
    const [useSeduleFeaturedTalksReq] = useSeduleFeatureTalkMutation();
    const [createResourceTalkReq] = useCreateResourceTalkMutation();
    const [scheduleDate, setScheduleDate] = useState(false);
    const [selectedData, setselectedData] = useState({});
    const [isScheduleDate, setIsScheduleDate] = useState(false);
    const [isActive, setisActive] = useState(-1);

    const handleClose = () => {
        dispatch(actions.modal.closeAddFeaturedTalk());
    };

    useEffect(() => {
        if (!isStatusInclude(getTalkListRes?.status)) return;
        const filteredData = getTalkListRes?.data?.filter((data: any) => data.ispublished === 1);
        searchText?.length > 0 && searchFeaturedTalkListData ? setTalkListData(searchFeaturedTalkListData) : setTalkListData(filteredData);
    }, [getTalkListRes, searchFeaturedTalkListData]);

    const form = useForm({
        defaultValues: defaultAddFeaturedTalk,
        resolver: yupResolver(Validation.Add_FEATURED_TALK(messages, isScheduleDate)),
    });
    const {
        handleSubmit,
        control,
        formState: { errors },
        watch,
        setValue,
    } = form;

    useEffect(() => {
        if (data?.searchData?._id) {
            setIsScheduleDate(true);
            setValue(Add_FEATURED_TALK?.IS_SCHEDULE_DATE, "true");
        }
    }, [data]);

    console.log("data >>>>>>>:", data);

    // const handleHideShow = () => {
    //     setIsHideShow(true);
    // };

    const convertToISO = (dateString: any) => {
        const date = new Date(dateString);
        const isoDate = date?.toISOString();
        return isoDate;
    };

    const [response, setResponse] = useState(null);

    const onSubmit = async (formData: any) => {
        console.log("formData", formData);
        console.log("selectedData", selectedData);

        const requestData = formData?.[Add_FEATURED_TALK?.IS_SCHEDULE_DATE]
            ? {
                  userId: userId,
                  featuredTalkId: data?.searchData?._id ? data?.searchData?._id : "",
                  scheduledTalkId: (selectedData as any)?._id,
                  scheduleDate: convertToISO(formData?.[Add_FEATURED_TALK?.SCHEDULE_DATE]),
              }
            : { userId: userId, talksId: (selectedData as any)?._id };

        const requestFunction = formData?.[Add_FEATURED_TALK?.IS_SCHEDULE_DATE] ? useSeduleFeaturedTalksReq : addFeaturedTalksReq;

        const response: any = await requestFunction(requestData);

        console.log("Talk added and possibly scheduled:", response);
        setResponse(response);

        if (isStatusInclude(response?.data?.status)) {
            handleClose();
        }
    };

    console.log("selectedData >>>>>>:", selectedData);

    return (
        <CommonModal open={open} onClose={handleClose} width={"sm"} title="Add Talks">
            <Box component={"form"}>
                {/* <InputItem form={form} name={Add_FEATURED_TALK?.TITLE} /> */}

                <Box sx={{ mb: "3rem" }}>
                    <SearchInput data={talkListData} name={SearchNames.ADD_FEATURED_TALK} onChange={setSearchText} />
                </Box>
                <Box sx={{ maxHeight: "550px", overflow: "auto" }}>
                    {isValidArray(talkListData) &&
                        talkListData?.map((talkListDataItem: any, idx: number) => {
                            return (
                                <Box key={idx + 1}>
                                    <Button
                                        fullWidth
                                        sx={{
                                            textAlign: "left",
                                            my: 1,
                                            py: 2,
                                            justifyContent: "flex-start",
                                            gap: 3,
                                            bgcolor: isActive === idx ? "#2E3252" : "",
                                            color: isActive === idx ? "white" : "",
                                        }}
                                        // onClick={handleHideShow}
                                        // onClick={() => onSubmit(talkListDataItem)}
                                        onClick={() => {
                                            setisActive(idx);
                                            setselectedData(talkListDataItem);
                                        }}
                                    >
                                        {talkListDataItem?.title}
                                    </Button>
                                </Box>
                            );
                        })}
                </Box>
                {/* <Button type="submit" sx={{ p: 1.5, mt: 2, ml: "auto", display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                    Send
                </Button> */}
            </Box>
            {(selectedData as any)?._id || data?.searchData?._id ? (
                <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                    <Box sx={{ padding: "0 0.8rem" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Box sx={{ display: "flex" }}>
                                <Label title="Schedule Date" />
                                <label style={{ fontSize: "12px", marginTop: "2px", marginLeft: "5px", fontStyle: "italic" }} htmlFor="Schedule_checkbox">
                                    {"( Do you want to schedule this talk for publish ? )"}
                                </label>
                            </Box>
                            <Box>
                                <Controller
                                    control={control}
                                    name={Add_FEATURED_TALK.IS_SCHEDULE_DATE}
                                    render={({ field: { value, onChange } }) => {
                                        return (
                                            <input
                                                checked={value ? true : false}
                                                type="checkbox"
                                                id="Schedule_checkbox"
                                                onChange={(e: any) => {
                                                    onChange(e.target.checked);
                                                    setIsScheduleDate(e.target.checked);
                                                }}
                                            />
                                        );
                                    }}
                                />
                            </Box>
                        </Box>
                        <Controller
                            control={control}
                            name={Add_FEATURED_TALK.SCHEDULE_DATE}
                            render={({ field: { value, onChange } }) => {
                                return (
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
                                        <Box sx={{ width: "100%" }}>
                                            <CommonDatePicker
                                                value={value || null}
                                                format="MM/dd/yyyy"
                                                views={["year", "month", "day"]}
                                                onChange={(date: any) => {
                                                    console.log("date >>>>>>:", date);
                                                    onChange(date);
                                                }}
                                                sx={{ width: "100%" }}
                                                disabled={!watch()?.[Add_FEATURED_TALK.IS_SCHEDULE_DATE]}
                                                minDate={new Date().setDate(new Date().getDate() + 1)}
                                            />
                                            {<ErrorMessage error={errors?.[Add_FEATURED_TALK.SCHEDULE_DATE]} />}
                                        </Box>
                                        <Box>
                                            <Button type="submit" sx={{ p: 2, display: "block", color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }}>
                                                Save
                                            </Button>
                                        </Box>
                                    </Box>
                                );
                            }}
                        />
                    </Box>
                </Box>
            ) : (
                <></>
            )}
        </CommonModal>
    );
};

export default AddFeaturedTalk;
